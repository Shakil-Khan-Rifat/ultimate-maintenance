import { createClient } from '@supabase/supabase-js';
import { seedTestimonials, seedWorks } from './seed';
import { compressImage, blobToDataURL } from './image';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabase = url && key ? createClient(url, key) : null;
/** 'live' = Supabase database shared by everyone. 'local' = demo data saved in this browser only. */
export const MODE = supabase ? 'live' : 'local';

const LS_KEYS = { leads: 'um_leads', testimonials: 'um_testimonials', works: 'um_works' };
const SEEDS = { leads: [], testimonials: seedTestimonials, works: seedWorks };
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`);

function readLocal(name) {
  const raw = localStorage.getItem(LS_KEYS[name]);
  if (raw) { try { return JSON.parse(raw); } catch { /* reseed below */ } }
  localStorage.setItem(LS_KEYS[name], JSON.stringify(SEEDS[name]));
  return SEEDS[name];
}
function writeLocal(name, rows) {
  try { localStorage.setItem(LS_KEYS[name], JSON.stringify(rows)); }
  catch { throw new Error('Browser storage is full. Connect Supabase (see Admin → Setup) to store more images.'); }
  emit();
}
const emit = () => window.dispatchEvent(new Event('um-data'));
const byNewest = (a, b) => String(b.created_at).localeCompare(String(a.created_at));

function table(name) {
  return {
    async list({ publishedOnly = false } = {}) {
      if (supabase) {
        let q = supabase.from(name).select('*').order('created_at', { ascending: false });
        if (publishedOnly) q = q.eq('published', true);
        const { data, error } = await q;
        if (error) throw error;
        return data;
      }
      const rows = readLocal(name);
      return (publishedOnly ? rows.filter((r) => r.published) : rows).slice().sort(byNewest);
    },
    async create(row) {
      const full = { id: uid(), created_at: new Date().toISOString(), ...row };
      if (supabase) {
        // No .select() so anonymous visitors can insert leads without read access.
        const { error } = await supabase.from(name).insert(full);
        if (error) throw error;
        if (name !== 'leads') emit();
        return full;
      }
      writeLocal(name, [full, ...readLocal(name)]);
      return full;
    },
    async update(id, patch) {
      if (supabase) {
        const { error } = await supabase.from(name).update(patch).eq('id', id);
        if (error) throw error;
        emit();
        return;
      }
      writeLocal(name, readLocal(name).map((r) => (r.id === id ? { ...r, ...patch } : r)));
    },
    async remove(id) {
      if (supabase) {
        const { error } = await supabase.from(name).delete().eq('id', id);
        if (error) throw error;
        emit();
        return;
      }
      writeLocal(name, readLocal(name).filter((r) => r.id !== id));
    },
  };
}

export const db = { leads: table('leads'), testimonials: table('testimonials'), works: table('works') };

export async function uploadImage(file) {
  if (supabase) {
    const blob = await compressImage(file, 1600, 0.85);
    const path = `${uid()}.jpg`;
    const { error } = await supabase.storage.from('media').upload(path, blob, { contentType: 'image/jpeg' });
    if (error) throw error;
    return supabase.storage.from('media').getPublicUrl(path).data.publicUrl;
  }
  return blobToDataURL(await compressImage(file, 1000, 0.72));
}

const LOCAL_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'ultimate2026';
export const auth = {
  async session() {
    if (supabase) return (await supabase.auth.getSession()).data.session;
    return sessionStorage.getItem('um_admin') ? { user: { email: sessionStorage.getItem('um_admin') } } : null;
  },
  async signIn(email, password) {
    if (supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      return data.session;
    }
    if (password !== LOCAL_PASSWORD) throw new Error('Incorrect password.');
    sessionStorage.setItem('um_admin', email || 'admin');
    return { user: { email } };
  },
  async signOut() {
    if (supabase) await supabase.auth.signOut();
    sessionStorage.removeItem('um_admin');
  },
};

/** Optional instant email alert for each new lead via Web3Forms (free). */
export async function notifyNewLead(lead) {
  const access_key = import.meta.env.VITE_WEB3FORMS_KEY;
  if (!access_key) return;
  try {
    await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key,
        subject: `New ${lead.temperature.toUpperCase()} lead: ${lead.name} — ${lead.property_type}`,
        from_name: 'Ultimate Maintenance Website',
        replyto: lead.email,
        name: lead.name, email: lead.email, phone: lead.phone, company: lead.company,
        property_type: lead.property_type, size: lead.size, frequency: lead.frequency,
        timeline: lead.timeline, city: lead.city, message: lead.message, lead_score: lead.score,
      }),
    });
  } catch { /* the lead is already saved; email alert is best-effort */ }
}
