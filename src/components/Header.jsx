import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Phone, Mail, MapPin, Menu, X, Clock } from 'lucide-react';
import { BUSINESS, asset } from '../lib/config';
import { Magnetic } from './motion';

const LINKS = [
  ['Services', '#services'], ['Industries', '#industries'], ['Our Work', '#work'],
  ['Reviews', '#reviews'], ['Areas', '#areas'], ['FAQ', '#faq'],
];

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return <motion.div className="progress-bar" style={{ scaleX }} />;
}

export function Loader({ onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 1400); return () => clearTimeout(t); }, [onDone]);
  return (
    <motion.div className="loader" exit={{ clipPath: 'inset(0 0 100% 0)' }} initial={{ clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
      <div style={{ textAlign: 'center' }}>
        <motion.img src={asset('/images/logo-mark.png')} alt="" initial={{ scale: 0.6, opacity: 0, rotate: -20 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
        <div className="loader-bar"><motion.span initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1.2, ease: 'easeInOut' }} /></div>
      </div>
    </motion.div>
  );
}

export function TopBar() {
  return (
    <div className="topbar">
      <div className="container">
        <div className="topbar-left">
          <a href={BUSINESS.phoneHref}><Phone size={14} /> {BUSINESS.phone}</a>
          <a href={`mailto:${BUSINESS.email}`} className="hide-sm"><Mail size={14} /> {BUSINESS.email}</a>
        </div>
        <div className="topbar-right">
          <span style={{ display: 'inline-flex', gap: 7, alignItems: 'center' }}><MapPin size={14} /> Idaho · Salt Lake City, UT · Colorado</span>
          <span style={{ display: 'inline-flex', gap: 7, alignItems: 'center' }}><Clock size={14} /> After-hours cleaning available</span>
        </div>
      </div>
    </div>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(null);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);

  return (
    <>
      <motion.header className={`nav ${scrolled ? 'scrolled' : ''}`} initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}>
        <div className="container nav-inner">
          <a href="#top" className="brand" aria-label={BUSINESS.name}>
            <img src={asset('/images/logo-mark.png')} alt="" />
            <div className="brand-text" style={{ color: scrolled ? undefined : '#fff' }}>
              <strong style={{ color: scrolled ? undefined : '#fff' }}>ULTIMATE</strong>
              <span style={{ color: scrolled ? undefined : 'var(--sky-300)' }}>Maintenance &amp; Cleaning</span>
            </div>
          </a>
          <ul className="nav-links" onMouseLeave={() => setHover(null)}>
            {LINKS.map(([label, href]) => (
              <li key={href} onMouseEnter={() => setHover(href)}>
                <a href={href} style={{ color: scrolled ? undefined : '#e6f0fa' }}>
                  {hover === href && <motion.span layoutId="navpill" className="nav-pill" style={{ background: scrolled ? undefined : 'rgba(255,255,255,.1)' }} transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="nav-cta">
            <a href={BUSINESS.phoneHref} className="nav-phone" style={{ color: scrolled ? undefined : '#fff' }}>
              <span className="ico"><Phone size={18} /></span>
              <span><small style={{ color: scrolled ? undefined : 'var(--sky-300)' }}>Call us today</small>{BUSINESS.phone}</span>
            </a>
            <Magnetic><a href="#quote" className="btn btn-sky btn-sm">Free Quote</a></Magnetic>
            <button className="menu-btn" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={22} /></button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ clipPath: 'circle(0% at 95% 4%)' }} animate={{ clipPath: 'circle(150% at 95% 4%)' }} exit={{ clipPath: 'circle(0% at 95% 4%)' }} transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}>
            <button className="mobile-close" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button>
            {[...LINKS, ['Get a Quote', '#quote']].map(([l, h], i) => (
              <motion.a key={h} href={h} className="big" onClick={() => setOpen(false)} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.05 }}>{l}</motion.a>
            ))}
            <div style={{ marginTop: 'auto', display: 'grid', gap: 12 }}>
              <a className="btn btn-sky" href={BUSINESS.phoneHref}><Phone size={18} /> {BUSINESS.phone}</a>
              <a className="btn btn-ghost" href={`mailto:${BUSINESS.email}`}><Mail size={18} /> Email us</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
