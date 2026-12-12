import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Phone, ShieldCheck, Leaf, CalendarClock, Sparkles, Building2, Star } from 'lucide-react';
import { BUSINESS } from '../lib/config';
import { Bubbles, Magnetic, ease } from './motion';

const LINES = [['Spotless', 'spaces.'], ['Healthier', 'workplaces.'], ['Every', 'single', 'visit.']];

export default function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const d = 1.55; // starts after the loader
  const show = ready ? 'show' : 'hidden';

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="hero-grid-bg" />
      <Bubbles count={16} />
      <div className="container">
        <motion.div style={{ y: textY, opacity: fade }}>
          <motion.span className="eyebrow dark" initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: d, duration: 0.6 }}>
            <Sparkles size={14} /> Commercial, Government &amp; Janitorial Cleaning · Boise, ID
          </motion.span>
          <motion.h1 initial="hidden" animate={show} variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: d + 0.1 } } }} aria-label="Spotless spaces. Healthier workplaces. Every single visit.">
            {LINES.map((line, li) => (
              <span className="line" key={li} aria-hidden>
                {line.map((w, wi) => (
                  <motion.span key={wi} className={`word ${li === 1 ? 'grad-text' : ''}`} variants={{ hidden: { y: '115%', rotate: 4 }, show: { y: 0, rotate: 0, transition: { duration: 0.9, ease } } }}>{w}</motion.span>
                ))}
              </span>
            ))}
          </motion.h1>
          <motion.p className="hero-lead" initial={{ opacity: 0, y: 24 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: d + 0.7, duration: 0.8, ease }}>
            Ultimate Maintenance &amp; Cleaning keeps offices, government facilities, medical facilities, schools, warehouses, restaurants, shops and banks
            pristine — on your schedule, with eco-friendly products and a crew you can trust.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 24 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: d + 0.85, duration: 0.8, ease }}>
            <Magnetic><a href="#quote" className="btn btn-sky">Get a Free Quote <ArrowRight size={18} /></a></Magnetic>
            <Magnetic><a href={BUSINESS.phoneHref} className="btn btn-ghost"><Phone size={18} /> {BUSINESS.phone}</a></Magnetic>
          </motion.div>
          <motion.div className="hero-trust" initial="hidden" animate={show} variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: d + 1 } } }}>
            {[[Leaf, 'Eco-friendly products'], [CalendarClock, 'Customizable plans'], [ShieldCheck, 'Experienced team']].map(([I, t]) => (
              <motion.span key={t} variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}><I size={18} /> {t}</motion.span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.92, y: 40 }} animate={ready ? { opacity: 1, scale: 1, y: 0 } : {}} transition={{ delay: d + 0.2, duration: 1.1, ease }}>
          <motion.div className="hero-ring" animate={{ rotate: [0, 1.5, 0, -1.5, 0] }} transition={{ duration: 12, repeat: Infinity }} />
          <div className="hero-photo"><motion.img src="https://images.unsplash.com/photo-1781637590564-01c65dbf2039?auto=format&fit=crop&w=1400&q=80" alt="Commercial cleaning technician vacuuming a modern office" style={{ y: imgY }} /></div>

          <motion.div className="float-card fc-1" initial={{ opacity: 0, x: -40 }} animate={ready ? { opacity: 1, x: 0 } : {}} transition={{ delay: d + 0.9, duration: 0.8, ease }}>
            <motion.div style={{ display: 'flex', gap: 12, alignItems: 'center' }} animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
              <span className="ico"><Building2 size={22} /></span>
              <div><strong>Commercial Experts</strong><small>Offices · Government · Medical</small></div>
            </motion.div>
          </motion.div>
          <motion.div className="float-card fc-2" initial={{ opacity: 0, x: 40 }} animate={ready ? { opacity: 1, x: 0 } : {}} transition={{ delay: d + 1.05, duration: 0.8, ease }}>
            <motion.div style={{ display: 'flex', gap: 12, alignItems: 'center' }} animate={{ y: [0, 8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
              <span className="ico"><Leaf size={22} /></span>
              <div><strong>Green Clean</strong><small>Safe for people &amp; pets</small></div>
            </motion.div>
          </motion.div>
          <motion.div className="float-card fc-3" initial={{ opacity: 0, y: 30 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: d + 1.2, duration: 0.8, ease }}>
            <div className="stars">{[...Array(5)].map((_, i) => <Star key={i} size={15} fill="currentColor" />)}</div>
            <div><strong style={{ fontSize: 15 }}>5-Star Service</strong><small>Satisfaction guaranteed</small></div>
          </motion.div>
        </motion.div>
      </div>
      <svg className="hero-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden>
        <path d="M0,40 C240,90 480,0 720,30 C960,60 1200,20 1440,50 L1440,90 L0,90 Z" fill="#eff8fd" />
      </svg>
    </section>
  );
}
