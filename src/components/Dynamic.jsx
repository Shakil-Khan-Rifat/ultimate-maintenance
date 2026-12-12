import { useEffect, useMemo, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, MapPin, X, ChevronLeft, ChevronRight, Quote, Star, Send, CheckCircle2, Phone, Mail, Clock, ArrowRight } from 'lucide-react';
import { db, notifyNewLead } from '../lib/data';
import { scoreLead } from '../lib/leadScore';
import { BUSINESS, asset, PROPERTY_TYPES, SIZES, FREQUENCIES, TIMELINES } from '../lib/config';
import { SectionHeading, Reveal, ease, Bubbles } from './motion';

function useTable(name) {
  const [rows, setRows] = useState(null);
  const load = useCallback(() => db[name].list({ publishedOnly: true }).then(setRows).catch(() => setRows([])), [name]);
  useEffect(() => { load(); window.addEventListener('um-data', load); return () => window.removeEventListener('um-data', load); }, [load]);
  return rows;
}

/* ---------------- Our Work ---------------- */
export function Work() {
  const works = useTable('works');
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState(null);
  const cats = useMemo(() => ['All', ...new Set((works || []).map((w) => w.category).filter(Boolean))], [works]);
  const shown = (works || []).filter((w) => filter === 'All' || w.category === filter);

  return (
    <section className="section" id="work">
      <div className="container">
        <SectionHeading eyebrow="Our Recent Work" title="See the" accent="Ultimate difference." text="A look at recent jobs from our crews across Idaho, Utah and Colorado." center />
        {cats.length > 2 && (
          <Reveal className="filters" y={20}>
            {cats.map((c) => (
              <button key={c} className={`filter ${filter === c ? 'active' : ''}`} onClick={() => setFilter(c)}>
                {filter === c && <motion.span layoutId="workpill" className="pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span>{c}</span>
              </button>
            ))}
          </Reveal>
        )}
        {works && shown.length === 0 && <p className="empty-note">New projects coming soon.</p>}
        <motion.div className="work-grid" layout>
          <AnimatePresence mode="popLayout">
            {shown.map((w, i) => (
              <motion.button layout key={w.id} className={`work-card ${w.featured && filter === 'All' ? 'featured' : ''}`} onClick={() => setOpen(w)}
                initial={{ opacity: 0, y: 40, scale: 0.95 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }}
                exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease }}>
                <img src={asset(w.image_url)} alt={w.title} loading="lazy" />
                {w.category && <span className="tag">{w.category}</span>}
                <span className="zoom"><ZoomIn size={18} /></span>
                <div className="overlay">
                  <h3>{w.title}</h3>
                  {w.location && <small><MapPin size={14} /> {w.location}</small>}
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="lightbox" onClick={() => setOpen(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="lightbox-card" onClick={(e) => e.stopPropagation()} initial={{ scale: 0.9, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, y: 30 }} transition={{ ease, duration: 0.5 }}>
              <img src={asset(open.image_url)} alt={open.title} />
              <div className="lightbox-body">
                <button className="icon-btn" onClick={() => setOpen(null)} aria-label="Close"><X size={18} /></button>
                {open.category && <span className="eyebrow">{open.category}</span>}
                <h3>{open.title}</h3>
                {open.location && <p style={{ display: 'flex', gap: 6, alignItems: 'center', fontWeight: 700, color: 'var(--sky-600)', marginBottom: 14 }}><MapPin size={16} /> {open.location}</p>}
                <p>{open.description}</p>
                <a href="#quote" onClick={() => setOpen(null)} className="btn btn-sky" style={{ marginTop: 26 }}>Get a similar quote <ArrowRight size={17} /></a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------------- Testimonials ---------------- */
export function Testimonials() {
  const items = useTable('testimonials');
  const [[idx, dir], setIdx] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const n = items?.length || 0;
  const go = useCallback((d) => setIdx(([i]) => [(i + d + n) % n, d]), [n]);
  useEffect(() => { if (n < 2 || paused) return; const t = setInterval(() => go(1), 6500); return () => clearInterval(t); }, [n, paused, go]);
  if (!items || n === 0) return null;
  const t = items[idx % n];
  const initials = t.name.split(' ').map((s) => s[0]).slice(0, 2).join('').toUpperCase();

  return (
    <section className="section testi" id="reviews" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="container" style={{ position: 'relative' }}>
        <SectionHeading light center eyebrow="Client Reviews" title="Trusted by businesses" accent="across the Mountain West." />
        <div className="testi-stage">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div key={t.id} className="testi-card" custom={dir}
              initial={{ opacity: 0, x: dir * 80, rotateY: dir * 8 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} exit={{ opacity: 0, x: dir * -80, rotateY: dir * -8 }}
              transition={{ duration: 0.6, ease }} drag="x" dragConstraints={{ left: 0, right: 0 }} onDragEnd={(_, i) => { if (Math.abs(i.offset.x) > 80) go(i.offset.x < 0 ? 1 : -1); }}>
              <Quote className="quote" size={44} />
              <div className="stars" style={{ justifyContent: 'center', marginBottom: 18 }}>
                {[...Array(5)].map((_, i) => <Star key={i} size={20} fill={i < (t.rating || 5) ? 'currentColor' : 'none'} />)}
              </div>
              <blockquote>“{t.text}”</blockquote>
              <div className="testi-person">
                <span className="avatar">{initials}</span>
                <div style={{ textAlign: 'left' }}><strong>{t.name}</strong><small>{t.role}</small></div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        {n > 1 && (
          <div className="testi-controls">
            <button className="icon-btn" onClick={() => go(-1)} aria-label="Previous review"><ChevronLeft size={20} /></button>
            <div className="dots">{items.map((it, i) => <button key={it.id} className={i === idx % n ? 'on' : ''} onClick={() => setIdx([i, i > idx ? 1 : -1])} aria-label={`Review ${i + 1}`} />)}</div>
            <button className="icon-btn" onClick={() => go(1)} aria-label="Next review"><ChevronRight size={20} /></button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------------- Quote / Contact form ---------------- */
const EMPTY = { name: '', company: '', email: '', phone: '', property_type: '', size: '', frequency: '', timeline: '', city: '', message: '', preferred_contact: 'Phone', website: '' };

export function QuoteForm() {
  const [f, setF] = useState(EMPTY);
  const [state, setState] = useState('idle'); // idle | sending | done
  const [error, setError] = useState('');
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target ? e.target.value : e }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (f.website) return setState('done'); // honeypot: bots fill hidden fields
    if (!f.name.trim() || !f.email.trim() || !f.phone.trim() || !f.property_type) return setError('Please add your name, email, phone and property type.');
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setError('Please enter a valid email address.');
    setState('sending');
    try {
      const { website, ...data } = f; // eslint-disable-line no-unused-vars
      const { score, temperature } = scoreLead(data);
      const lead = await db.leads.create({ ...data, score, temperature, status: 'new', notes: '' });
      notifyNewLead(lead);
      setState('done');
      setF(EMPTY);
      document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
    } catch (err) {
      setState('idle');
      setError(`Sorry, something went wrong (${err.message}). Please call us at ${BUSINESS.phone}.`);
    }
  };

  return (
    <section className="section quote" id="quote">
      <Bubbles count={10} />
      <div className="container quote-grid">
        <div>
          <SectionHeading light eyebrow="Free Quote" title="Let's make your space" accent="shine." text="Tell us about your facility and we'll get back to you quickly with a free, no-obligation quote." />
          <div className="contact-list" style={{ marginTop: -20 }}>
            {[[Phone, 'Call or text', BUSINESS.phone, BUSINESS.phoneHref], [Mail, 'Email', BUSINESS.email, `mailto:${BUSINESS.email}`], [Clock, 'Availability', 'Daytime, after-hours & weekends', null]].map(([I, l, v, h], i) => {
              const Tag = h ? motion.a : motion.div;
              return (
                <Tag key={l} href={h || undefined} className="contact-item" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.1, ease, duration: 0.7 }}>
                  <span className="ico"><I size={22} /></span>
                  <div><small>{l}</small><strong>{v}</strong></div>
                </Tag>
              );
            })}
          </div>
        </div>

        <Reveal className="form-card" y={60} delay={0.1}>
          <AnimatePresence mode="wait">
            {state === 'done' ? (
              <motion.div key="ok" className="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                <motion.div className="check" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.1 }}><CheckCircle2 size={48} /></motion.div>
                <h3>Thank you! We got it.</h3>
                <p>A member of our team will reach out shortly. Need us sooner? Call <a href={BUSINESS.phoneHref} style={{ color: 'var(--sky-600)', fontWeight: 700 }}>{BUSINESS.phone}</a>.</p>
                <button className="btn btn-outline" onClick={() => setState('idle')}>Send another request</button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} noValidate>
                <h3>Request your free quote</h3>
                <p style={{ color: 'var(--muted)', marginBottom: 24 }}>Takes less than a minute.</p>
                <div className="form-grid">
                  <div className="field"><label>Full name <em>*</em></label><input value={f.name} onChange={set('name')} autoComplete="name" placeholder="Jane Smith" /></div>
                  <div className="field"><label>Company</label><input value={f.company} onChange={set('company')} autoComplete="organization" placeholder="Business name" /></div>
                  <div className="field"><label>Email <em>*</em></label><input type="email" value={f.email} onChange={set('email')} autoComplete="email" placeholder="you@company.com" /></div>
                  <div className="field"><label>Phone <em>*</em></label><input type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" placeholder="(208) 555-0123" /></div>
                  <div className="field"><label>Property type <em>*</em></label>
                    <select value={f.property_type} onChange={set('property_type')}><option value="">Select…</option>{PROPERTY_TYPES.map((o) => <option key={o}>{o}</option>)}</select></div>
                  <div className="field"><label>Approx. size</label>
                    <select value={f.size} onChange={set('size')}><option value="">Select…</option>{SIZES.map((o) => <option key={o}>{o}</option>)}</select></div>
                  <div className="field"><label>How often?</label>
                    <select value={f.frequency} onChange={set('frequency')}><option value="">Select…</option>{FREQUENCIES.map((o) => <option key={o}>{o}</option>)}</select></div>
                  <div className="field"><label>City</label><input value={f.city} onChange={set('city')} placeholder="Boise, Meridian, SLC…" /></div>
                  <div className="field full"><label>When do you need service?</label>
                    <div className="seg">{TIMELINES.map((o) => <button type="button" key={o} className={f.timeline === o ? 'on' : ''} onClick={() => set('timeline')(o)}>{o}</button>)}</div></div>
                  <div className="field full"><label>Tell us about your space</label><textarea value={f.message} onChange={set('message')} placeholder="Number of floors, restrooms, special requests, preferred cleaning times…" /></div>
                  <div className="field full"><label>Best way to reach you</label>
                    <div className="seg">{['Phone', 'Text', 'Email'].map((o) => <button type="button" key={o} className={f.preferred_contact === o ? 'on' : ''} onClick={() => set('preferred_contact')(o)}>{o}</button>)}</div></div>
                  <input tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} style={{ position: 'absolute', left: -9999, opacity: 0 }} aria-hidden />
                </div>
                {error && <p className="form-error">{error}</p>}
                <div className="form-foot">
                  <small>We'll never share your information. No spam, ever.</small>
                  <motion.button type="submit" className="btn btn-sky" disabled={state === 'sending'} whileTap={{ scale: 0.96 }}>
                    {state === 'sending' ? 'Sending…' : <>Get My Free Quote <Send size={17} /></>}
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
