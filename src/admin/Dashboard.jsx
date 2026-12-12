import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Flame, Thermometer, Snowflake, Sparkles, Phone, Mail, ArrowRight, BarChart3, GitBranch, MessageSquareQuote, Images } from 'lucide-react';
import { useRows, TempBadge, timeAgo } from './ui';
import { STATUSES } from './Leads';

const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function Dashboard() {
  const { rows: leads } = useRows('leads');
  const { rows: testis } = useRows('testimonials');
  const { rows: works } = useRows('works');
  const L = leads || [];
  const week = L.filter((l) => Date.now() - new Date(l.created_at) < 7 * 864e5).length;
  const count = (t) => L.filter((l) => l.temperature === t).length;
  const byType = Object.entries(L.reduce((m, l) => ({ ...m, [l.property_type || 'Other']: (m[l.property_type || 'Other'] || 0) + 1 }), {})).sort((a, b) => b[1] - a[1]).slice(0, 7);
  const max = Math.max(1, ...byType.map(([, v]) => v));
  const hot = L.filter((l) => l.temperature === 'hot' && !['won', 'lost'].includes(l.status)).slice(0, 5);
  const kpis = [
    ['Total leads', L.length, Users, 'var(--grad-sky)'],
    ['Hot leads', count('hot'), Flame, '#ef4444'],
    ['Warm leads', count('warm'), Thermometer, '#f59e0b'],
    ['Cold leads', count('cold'), Snowflake, '#3b82f6'],
    ['New this week', week, Sparkles, 'var(--navy-700)'],
  ];
  const hour = new Date().getHours();

  return (
    <>
      <div className="adm-top">
        <div>
          <h1>Good {hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening'} 👋</h1>
          <p>Here's what's happening with your leads and website.</p>
        </div>
        <div className="adm-actions">
          <Link to="/admin/testimonials" className="abtn"><MessageSquareQuote size={16} /> Add review</Link>
          <Link to="/admin/work" className="abtn"><Images size={16} /> Post work</Link>
          <Link to="/admin/leads" className="abtn primary">View leads <ArrowRight size={16} /></Link>
        </div>
      </div>

      <motion.div className="kpis" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.06 } } }}>
        {kpis.map(([label, val, Icon, color]) => (
          <motion.div className="kpi" key={label} variants={fadeUp} whileHover={{ y: -4 }}>
            <small><Icon size={15} /> {label}</small>
            <strong>{leads ? val : '–'}</strong>
            <span className="bar" style={{ background: color }} />
          </motion.div>
        ))}
      </motion.div>

      <div className="dash-grid">
        <motion.div className="panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h3><Flame size={18} color="#ef4444" /> Hot leads to follow up</h3>
          {hot.length === 0 && <p style={{ color: 'var(--muted)' }}>No open hot leads right now. New quote requests will appear here automatically.</p>}
          <div style={{ display: 'grid', gap: 10 }}>
            {hot.map((l) => (
              <div key={l.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, border: '1px solid var(--line)', borderRadius: 14, flexWrap: 'wrap' }}>
                <TempBadge t={l.temperature} />
                <div style={{ flex: 1, minWidth: 140 }}>
                  <strong>{l.name}</strong>{l.company && <span style={{ color: 'var(--muted)' }}> · {l.company}</span>}
                  <div style={{ fontSize: 13, color: 'var(--muted)' }}>{l.property_type} · {l.city || '—'} · {timeAgo(l.created_at)}</div>
                </div>
                {l.phone && <a className="abtn sm call" href={`tel:${l.phone}`}><Phone size={14} /> Call</a>}
                <a className="abtn sm mail" href={`mailto:${l.email}`}><Mail size={14} /> Email</a>
              </div>
            ))}
          </div>
        </motion.div>

        <div style={{ display: 'grid', gap: 20 }}>
          <motion.div className="panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <h3><GitBranch size={18} /> Pipeline</h3>
            <div className="funnel">
              {STATUSES.map(([key, label]) => {
                const n = L.filter((l) => (l.status || 'new') === key).length;
                return (
                  <div className="hbar" key={key}>
                    <span>{label}</span>
                    <div className="track"><motion.div className="fill" initial={{ width: 0 }} animate={{ width: `${L.length ? (n / L.length) * 100 : 0}%` }} transition={{ duration: 0.9, delay: 0.4 }} style={{ background: key === 'won' ? '#22c55e' : key === 'lost' ? '#cbd5e1' : undefined }} /></div>
                    <b>{n}</b>
                  </div>
                );
              })}
            </div>
          </motion.div>
          <motion.div className="panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <h3><BarChart3 size={18} /> Leads by property type</h3>
            {byType.length === 0 && <p style={{ color: 'var(--muted)' }}>No leads yet.</p>}
            {byType.map(([k, v]) => (
              <div className="hbar" key={k}>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{k}</span>
                <div className="track"><motion.div className="fill" initial={{ width: 0 }} animate={{ width: `${(v / max) * 100}%` }} transition={{ duration: 0.9, delay: 0.5 }} /></div>
                <b>{v}</b>
              </div>
            ))}
          </motion.div>
          <motion.div className="panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} style={{ display: 'flex', gap: 24 }}>
            <div><small style={{ color: 'var(--muted)', fontWeight: 700 }}>Live reviews</small><div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700 }}>{(testis || []).filter((t) => t.published).length}</div></div>
            <div><small style={{ color: 'var(--muted)', fontWeight: 700 }}>Work posts</small><div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700 }}>{(works || []).filter((w) => w.published).length}</div></div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
