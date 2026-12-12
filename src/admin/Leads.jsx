import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Phone, Mail, MessageSquare, Download, X, Trash2, Inbox, Flame, Thermometer, Snowflake, Copy, ExternalLink, Gauge } from 'lucide-react';
import { db } from '../lib/data';
import { scoreLead } from '../lib/leadScore';
import { BUSINESS } from '../lib/config';
import { useRows, TempBadge, timeAgo, useToast, confirmDelete } from './ui';

export const STATUSES = [['new', 'New'], ['contacted', 'Contacted'], ['quoted', 'Quote sent'], ['won', 'Won'], ['lost', 'Lost']];
const statusLabel = (s) => (STATUSES.find(([k]) => k === s) || STATUSES[0])[1];

export default function Leads() {
  const { rows, error } = useRows('leads');
  const [temp, setTemp] = useState('all');
  const [status, setStatus] = useState('all');
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('newest');
  const [openId, setOpenId] = useState(null);
  const toast = useToast();

  const L = useMemo(() => rows || [], [rows]);
  const filtered = useMemo(() => {
    const s = q.toLowerCase();
    return L.filter((l) => (temp === 'all' || l.temperature === temp) && (status === 'all' || (l.status || 'new') === status))
      .filter((l) => !s || [l.name, l.company, l.email, l.phone, l.city, l.property_type].some((v) => v?.toLowerCase().includes(s)))
      .sort((a, b) => (sort === 'score' ? (b.score || 0) - (a.score || 0) : String(b.created_at).localeCompare(String(a.created_at))));
  }, [L, temp, status, q, sort]);
  const open = L.find((l) => l.id === openId);

  const update = async (id, patch, msg) => {
    try { await db.leads.update(id, patch); if (msg) toast(msg); } catch (e) { toast(e.message, 'err'); }
  };
  const markContacted = (l) => { if ((l.status || 'new') === 'new') update(l.id, { status: 'contacted' }); };

  const exportCsv = () => {
    const cols = ['created_at', 'temperature', 'score', 'status', 'name', 'company', 'email', 'phone', 'property_type', 'size', 'frequency', 'timeline', 'city', 'preferred_contact', 'message', 'notes'];
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const csv = [cols.join(','), ...filtered.map((l) => cols.map((c) => esc(l[c])).join(','))].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = `leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  const tabs = [['all', 'All', null], ['hot', 'Hot', Flame], ['warm', 'Warm', Thermometer], ['cold', 'Cold', Snowflake]];

  return (
    <>
      <div className="adm-top">
        <div><h1>Leads</h1><p>Everyone who requested a quote from the website, scored automatically as hot, warm or cold.</p></div>
        <div className="adm-actions"><button className="abtn" onClick={exportCsv} disabled={!filtered.length}><Download size={16} /> Export CSV</button></div>
      </div>

      <div className="toolbar">
        <div className="tabs">
          {tabs.map(([k, label, I]) => (
            <button key={k} className={temp === k ? 'on' : ''} onClick={() => setTemp(k)}>
              {temp === k && <motion.span layoutId="leadtab" className="pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
              <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>{I && <I size={14} />}{label} <small style={{ opacity: 0.7 }}>{k === 'all' ? L.length : L.filter((l) => l.temperature === k).length}</small></span>
            </button>
          ))}
        </div>
        <div className="search"><Search size={17} color="var(--muted)" /><input placeholder="Search name, company, email, city…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <select className="aselect" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">All statuses</option>
          {STATUSES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        </select>
        <select className="aselect" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="newest">Newest first</option><option value="score">Highest score</option>
        </select>
      </div>

      {error && <p className="form-error">Could not load leads: {error}</p>}
      {rows && filtered.length === 0 ? (
        <div className="empty"><Inbox size={40} /><h3 style={{ marginBottom: 6 }}>{L.length ? 'No leads match these filters' : 'No leads yet'}</h3><p>{L.length ? 'Try clearing the search or filters.' : 'When someone fills out the quote form on the website, they will show up here.'}</p></div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table className="lead-table">
            <thead><tr><th>Lead</th><th>Temp</th><th className="hide-md">Property</th><th className="hide-md">City</th><th className="hide-md">Score</th><th>Status</th><th className="hide-md">Received</th><th>Contact</th></tr></thead>
            <tbody>
              <AnimatePresence initial={false}>
                {filtered.map((l, i) => (
                  <motion.tr key={l.id} onClick={() => setOpenId(l.id)} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: Math.min(i, 10) * 0.03 }}>
                    <td className="who">
                      <strong>{(l.status || 'new') === 'new' && <span className="new-dot" title="New" />}{l.name}</strong>
                      <small>{l.company || l.email}</small>
                    </td>
                    <td><TempBadge t={l.temperature} /></td>
                    <td className="hide-md">{l.property_type || '—'}<div style={{ fontSize: 12.5, color: 'var(--muted)' }}>{l.frequency}</div></td>
                    <td className="hide-md">{l.city || '—'}</td>
                    <td className="hide-md"><span className="score">{l.score ?? '—'}</span></td>
                    <td><span className="badge status">{statusLabel(l.status)}</span></td>
                    <td className="hide-md" style={{ color: 'var(--muted)', whiteSpace: 'nowrap' }}>{timeAgo(l.created_at)}</td>
                    <td onClick={(e) => e.stopPropagation()}>
                      <div className="row-actions">
                        {l.phone && <a className="abtn sm call" href={`tel:${l.phone}`} onClick={() => markContacted(l)} title={`Call ${l.phone}`}><Phone size={14} /></a>}
                        <a className="abtn sm mail" href={`mailto:${l.email}`} onClick={() => markContacted(l)} title={`Email ${l.email}`}><Mail size={14} /></a>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      )}

      <AnimatePresence>
        {open && <LeadDrawer key={open.id} lead={open} onClose={() => setOpenId(null)} update={update} markContacted={markContacted} />}
      </AnimatePresence>
    </>
  );
}

const first = (n) => (n || '').split(' ')[0] || 'there';
const TEMPLATES = {
  'Follow up on quote request': (l) => ({
    subject: `Your cleaning quote request — ${BUSINESS.name}`,
    body: `Hi ${first(l.name)},\n\nThank you for reaching out to ${BUSINESS.name} about cleaning for your ${(l.property_type || 'facility').toLowerCase()}${l.city ? ` in ${l.city}` : ''}.\n\nI'd love to learn a bit more about your space and schedule a quick, free walkthrough so we can put together an accurate quote. What day and time work best for you this week?\n\nBest regards,\n${BUSINESS.name}\n${BUSINESS.phone}\n${BUSINESS.email}`,
  }),
  'Schedule a walkthrough': (l) => ({
    subject: `Scheduling your free walkthrough`,
    body: `Hi ${first(l.name)},\n\nWe'd be happy to stop by${l.company ? ` ${l.company}` : ''} for a free walkthrough. It usually takes 15–20 minutes and helps us tailor a cleaning plan to your needs.\n\nCould you reply with two or three times that work for you?\n\nThank you,\n${BUSINESS.name}\n${BUSINESS.phone}`,
  }),
  'Send quote': (l) => ({
    subject: `Your cleaning proposal from ${BUSINESS.name}`,
    body: `Hi ${first(l.name)},\n\nThanks again for the opportunity. Based on your ${(l.property_type || 'facility').toLowerCase()}${l.frequency ? ` and ${l.frequency.toLowerCase()} service` : ''}, here is our proposal:\n\n• Scope: \n• Frequency: ${l.frequency || ''}\n• Price: $\n\nLet me know if you have any questions — we're ready to get started whenever you are.\n\nBest,\n${BUSINESS.name}\n${BUSINESS.phone}`,
  }),
  'Thank you / welcome': (l) => ({
    subject: `Welcome to ${BUSINESS.name}!`,
    body: `Hi ${first(l.name)},\n\nThank you for choosing ${BUSINESS.name}! We're excited to take care of your space. Your first cleaning is scheduled for: \n\nIf anything comes up, call or text us anytime at ${BUSINESS.phone}.\n\nWarm regards,\n${BUSINESS.name}`,
  }),
};

function LeadDrawer({ lead: l, onClose, update, markContacted }) {
  const toast = useToast();
  const [notes, setNotes] = useState(l.notes || '');
  const [tpl, setTpl] = useState(Object.keys(TEMPLATES)[0]);
  const [mail, setMail] = useState(() => TEMPLATES[tpl](l));
  useEffect(() => { const k = (e) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [onClose]);
  const { parts } = scoreLead(l);
  const enc = encodeURIComponent;
  const mailto = `mailto:${l.email}?subject=${enc(mail.subject)}&body=${enc(mail.body)}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(l.email)}&su=${enc(mail.subject)}&body=${enc(mail.body)}`;
  const del = async () => { if (!confirmDelete(`the lead from ${l.name}`)) return; await db.leads.remove(l.id); toast('Lead deleted'); onClose(); };
  const copy = (v) => { navigator.clipboard?.writeText(v); toast('Copied'); };

  return (
    <>
      <motion.div className="drawer-bg" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
      <motion.aside className="drawer" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 320, damping: 34 }}>
        <div className="drawer-head">
          <button className="icon-btn" onClick={onClose} aria-label="Close"><X size={18} /></button>
          <TempBadge t={l.temperature} />
          <h2>{l.name}</h2>
          <p>{[l.company, l.property_type, l.city].filter(Boolean).join(' · ')} — received {new Date(l.created_at).toLocaleString()}</p>
        </div>
        <div className="drawer-body">
          <div className="contact-btns">
            <a className="abtn call" href={l.phone ? `tel:${l.phone}` : undefined} onClick={() => markContacted(l)} aria-disabled={!l.phone}><Phone size={16} /> Call</a>
            <a className="abtn" href={l.phone ? `sms:${l.phone}` : undefined} onClick={() => markContacted(l)}><MessageSquare size={16} /> Text</a>
            <a className="abtn mail" href={`mailto:${l.email}`} onClick={() => markContacted(l)}><Mail size={16} /> Email</a>
          </div>

          <div className="kv">
            <div><small>Email</small><span>{l.email} <button className="abtn sm" style={{ padding: '2px 6px', marginLeft: 4 }} onClick={() => copy(l.email)} aria-label="Copy email"><Copy size={12} /></button></span></div>
            <div><small>Phone</small><span>{l.phone || '—'} {l.phone && <button className="abtn sm" style={{ padding: '2px 6px', marginLeft: 4 }} onClick={() => copy(l.phone)} aria-label="Copy phone"><Copy size={12} /></button>}</span></div>
            <div><small>Property</small><span>{l.property_type || '—'}</span></div>
            <div><small>Size</small><span>{l.size || '—'}</span></div>
            <div><small>Frequency</small><span>{l.frequency || '—'}</span></div>
            <div><small>Timeline</small><span>{l.timeline || '—'}</span></div>
            <div><small>City</small><span>{l.city || '—'}</span></div>
            <div><small>Prefers</small><span>{l.preferred_contact || '—'}</span></div>
          </div>

          {l.message && <div><span className="label">Message</span><div className="msg-box">{l.message}</div></div>}

          <div>
            <span className="label">Lead temperature</span>
            <div className="temp-pick">
              {[['hot', Flame], ['warm', Thermometer], ['cold', Snowflake]].map(([t, I]) => (
                <button key={t} className={`${t} ${l.temperature === t ? 'on' : ''}`} onClick={() => update(l.id, { temperature: t }, `Marked as ${t}`)}><I size={16} /> {t}</button>
              ))}
            </div>
          </div>

          <div>
            <span className="label">Status</span>
            <div className="pipeline">
              {STATUSES.map(([k, label]) => <button key={k} className={(l.status || 'new') === k ? 'on' : ''} onClick={() => update(l.id, { status: k }, `Status: ${label}`)}>{label}</button>)}
            </div>
          </div>

          <div>
            <span className="label">Email this lead</span>
            <div style={{ display: 'grid', gap: 10 }}>
              <select className="aselect" value={tpl} onChange={(e) => { setTpl(e.target.value); setMail(TEMPLATES[e.target.value](l)); }}>{Object.keys(TEMPLATES).map((k) => <option key={k}>{k}</option>)}</select>
              <input className="ainput" value={mail.subject} onChange={(e) => setMail({ ...mail, subject: e.target.value })} aria-label="Subject" />
              <textarea className="atextarea" rows={8} value={mail.body} onChange={(e) => setMail({ ...mail, body: e.target.value })} aria-label="Message" />
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <a className="abtn primary" href={gmail} target="_blank" rel="noreferrer" onClick={() => markContacted(l)}><ExternalLink size={15} /> Send with Gmail</a>
                <a className="abtn" href={mailto} onClick={() => markContacted(l)}><Mail size={15} /> Open in mail app</a>
              </div>
            </div>
          </div>

          <div>
            <span className="label">Private notes</span>
            <textarea className="atextarea" placeholder="Walkthrough booked for Tuesday, wants nightly service…" value={notes} onChange={(e) => setNotes(e.target.value)} onBlur={() => notes !== (l.notes || '') && update(l.id, { notes }, 'Notes saved')} />
          </div>

          <div className="panel" style={{ padding: 18 }}>
            <h3 style={{ marginBottom: 12 }}><Gauge size={17} /> Auto score: {l.score ?? '—'} / 100</h3>
            <div className="score-parts">{parts.map(([k, v]) => <div key={k}><span style={{ color: 'var(--muted)' }}>{k}</span><b>+{v}</b></div>)}</div>
            <p style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 10 }}>70+ is hot, 45–69 is warm, under 45 is cold. You can change the temperature by hand at any time.</p>
          </div>

          <button className="abtn danger" onClick={del} style={{ justifySelf: 'start' }}><Trash2 size={15} /> Delete lead</button>
        </div>
      </motion.aside>
    </>
  );
}
