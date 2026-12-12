import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Star, Pencil, Trash2, MessageSquareQuote } from 'lucide-react';
import { db } from '../lib/data';
import { useRows, Modal, Toggle, useToast, confirmDelete, timeAgo } from './ui';

const BLANK = { name: '', role: '', rating: 5, text: '', published: true };

export default function TestimonialsAdmin() {
  const { rows, error } = useRows('testimonials');
  const [edit, setEdit] = useState(null);
  const toast = useToast();

  const save = async (t) => {
    try {
      const { id, created_at, ...data } = t; // eslint-disable-line no-unused-vars
      if (id) await db.testimonials.update(id, { ...data, sample: false });
      else await db.testimonials.create({ ...data, sample: false });
      toast(id ? 'Testimonial updated' : 'Testimonial posted to the website');
      setEdit(null);
    } catch (e) { toast(e.message, 'err'); }
  };
  const del = async (t) => { if (!confirmDelete(`the review from ${t.name}`)) return; await db.testimonials.remove(t.id); toast('Testimonial deleted'); };
  const togglePub = (t) => db.testimonials.update(t.id, { published: !t.published }).then(() => toast(t.published ? 'Hidden from website' : 'Now showing on website'));

  return (
    <>
      <div className="adm-top">
        <div><h1>Testimonials</h1><p>Post new client reviews. Published reviews appear in the website's review carousel instantly.</p></div>
        <button className="abtn sky" onClick={() => setEdit(BLANK)}><Plus size={17} /> Add testimonial</button>
      </div>
      {error && <p className="form-error">{error}</p>}
      {rows && rows.length === 0 && <div className="empty"><MessageSquareQuote size={40} /><h3>No testimonials yet</h3><p>Add your first client review.</p></div>}
      <div className="cards-grid">
        <AnimatePresence>
          {(rows || []).map((t) => (
            <motion.div layout key={t.id} className="tcard" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
              <div className="meta">
                <div className="stars">{[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < t.rating ? 'currentColor' : 'none'} />)}</div>
                {t.sample && <span className="badge sample">Sample — replace</span>}
              </div>
              <p>“{t.text}”</p>
              <div><strong>{t.name}</strong><div style={{ fontSize: 13, color: 'var(--muted)' }}>{t.role} · {timeAgo(t.created_at)}</div></div>
              <div className="foot">
                <Toggle on={!!t.published} onChange={() => togglePub(t)} label={t.published ? 'Published' : 'Hidden'} />
                <div style={{ display: 'flex', gap: 6 }}>
                  <button className="abtn sm" onClick={() => setEdit(t)}><Pencil size={14} /> Edit</button>
                  <button className="abtn sm danger" onClick={() => del(t)} aria-label="Delete"><Trash2 size={14} /></button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <TestimonialForm value={edit} onClose={() => setEdit(null)} onSave={save} />
    </>
  );
}

function TestimonialForm({ value, onClose, onSave }) {
  return (
    <Modal open={!!value} onClose={onClose} title={value?.id ? 'Edit testimonial' : 'New testimonial'}>
      {value && <Form key={value.id || 'new'} initial={value} onSave={onSave} onClose={onClose} />}
    </Modal>
  );
}

function Form({ initial, onSave, onClose }) {
  const [t, setT] = useState(initial);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setT({ ...t, [k]: e.target.value });
  const submit = async (e) => { e.preventDefault(); setBusy(true); await onSave(t); setBusy(false); };
  return (
    <form onSubmit={submit}>
      <div className="mgrid">
        <div className="mfield"><label>Client name *</label><input className="ainput" required value={t.name} onChange={set('name')} placeholder="Sarah Johnson" /></div>
        <div className="mfield"><label>Title / company / city</label><input className="ainput" value={t.role} onChange={set('role')} placeholder="Office Manager · Boise" /></div>
        <div className="mfield full"><label>Rating</label>
          <div className="rating-pick">{[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} className={n <= t.rating ? 'on' : ''} onClick={() => setT({ ...t, rating: n })} aria-label={`${n} stars`}><Star size={28} fill="currentColor" /></button>)}</div>
        </div>
        <div className="mfield full"><label>Review *</label><textarea className="atextarea" rows={5} required value={t.text} onChange={set('text')} placeholder="What did the client say?" /></div>
        <div className="mfield full"><Toggle on={!!t.published} onChange={(v) => setT({ ...t, published: v })} label="Show on website" /></div>
      </div>
      <div className="modal-foot">
        <button type="button" className="abtn" onClick={onClose}>Cancel</button>
        <button className="abtn primary" disabled={busy}>{busy ? 'Saving…' : initial.id ? 'Save changes' : 'Post testimonial'}</button>
      </div>
    </form>
  );
}
