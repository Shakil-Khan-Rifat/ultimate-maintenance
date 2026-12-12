import { useEffect, useState } from 'react';
import { NavLink, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, Users, MessageSquareQuote, Images, Settings2, LogOut, ExternalLink, Menu, X, Lock } from 'lucide-react';
import { auth, MODE } from '../lib/data';
import { BUSINESS, BASE, asset } from '../lib/config';
import { ToastProvider, useRows } from './ui';
import Dashboard from './Dashboard';
import Leads from './Leads';
import TestimonialsAdmin from './TestimonialsAdmin';
import WorksAdmin from './WorksAdmin';
import Setup from './Setup';
import './admin.css';

export default function Admin() {
  const [session, setSession] = useState(undefined);
  useEffect(() => { document.title = `Admin · ${BUSINESS.short}`; auth.session().then(setSession); }, []);
  if (session === undefined) return null;
  if (!session) return <Login onIn={setSession} />;
  return <ToastProvider><Shell session={session} onOut={() => { auth.signOut(); setSession(null); }} /></ToastProvider>;
}

function Login({ onIn }) {
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setErr(''); setBusy(true);
    try { onIn(await auth.signIn(email, pw)); } catch (x) { setErr(x.message); }
    setBusy(false);
  };
  return (
    <div className="login">
      <motion.div className="login-card" initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
        <img src={asset('/images/logo.png')} alt={BUSINESS.name} />
        <h1>Team Dashboard</h1>
        <p>Sign in to manage leads, reviews and your work gallery.</p>
        <form onSubmit={submit}>
          <input className="ainput" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required={MODE === 'live'} autoComplete="username" />
          <input className="ainput" type="password" placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)} required autoComplete="current-password" />
          {err && <p className="form-error" style={{ margin: 0 }}>{err}</p>}
          <button className="abtn primary" style={{ justifyContent: 'center', padding: 14 }} disabled={busy}><Lock size={16} /> {busy ? 'Signing in…' : 'Sign in'}</button>
          {MODE === 'local' && <div className="hint"><b>Demo mode.</b> Data is saved in this browser only. The password is set by <code>VITE_ADMIN_PASSWORD</code> (see README). Connect Supabase to go live.</div>}
        </form>
        <a href={BASE} style={{ display: 'block', textAlign: 'center', marginTop: 18, color: 'var(--muted)', fontSize: 14 }}>← Back to website</a>
      </motion.div>
    </div>
  );
}

function Shell({ session, onOut }) {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const { rows: leads } = useRows('leads');
  const fresh = (leads || []).filter((l) => l.status === 'new').length;
  useEffect(() => setOpen(false), [loc.pathname]);
  const links = [
    ['/admin', 'Dashboard', LayoutDashboard, true],
    ['/admin/leads', 'Leads', Users, false, fresh],
    ['/admin/testimonials', 'Testimonials', MessageSquareQuote],
    ['/admin/work', 'Our Work', Images],
    ['/admin/setup', 'Setup', Settings2],
  ];
  return (
    <div className="adm">
      <div className="adm-mobile-top">
        <img src={asset('/images/logo-light.png')} alt="" />
        <button className="icon-btn" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X size={18} /> : <Menu size={18} />}</button>
      </div>
      <aside className={`adm-side ${open ? 'open' : ''}`}>
        <div className="logo">
          <img src={asset('/images/logo-mark.png')} alt="" />
          <div><strong>Ultimate</strong><small>Admin Panel</small></div>
        </div>
        {links.map(([to, label, Icon, end, count]) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => `adm-link ${isActive ? 'active' : ''}`}>
            {({ isActive }) => (<>
              {isActive && <motion.span layoutId="admpill" className="pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
              <Icon size={19} /> <span>{label}</span>
              {count > 0 && <span className="count">{count}</span>}
            </>)}
          </NavLink>
        ))}
        <div className="bottom">
          <div className="adm-mode">
            <b><span className="dot" style={{ background: MODE === 'live' ? '#22c55e' : '#f59e0b' }} /> {MODE === 'live' ? 'Live database' : 'Demo mode'}</b>
            {session.user?.email || 'admin'}
          </div>
          <a href={BASE} target="_blank" rel="noreferrer" className="adm-link"><ExternalLink size={18} /> <span>View website</span></a>
          <button className="adm-link" style={{ background: 'none', border: 0, width: '100%' }} onClick={onOut}><LogOut size={18} /> <span>Sign out</span></button>
        </div>
      </aside>
      <main className="adm-main">
        <Routes>
          <Route index element={<Dashboard />} />
          <Route path="leads" element={<Leads />} />
          <Route path="testimonials" element={<TestimonialsAdmin />} />
          <Route path="work" element={<WorksAdmin />} />
          <Route path="setup" element={<Setup />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </main>
    </div>
  );
}
