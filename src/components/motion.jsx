import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export const ease = [0.22, 1, 0.36, 1];

/** Fades + slides children in when they scroll into view. */
export function Reveal({ children, delay = 0, y = 40, x = 0, className, as = 'div', once = true, ...rest }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease }}
      {...rest}
    >
      {children}
    </M>
  );
}

export const stagger = (s = 0.08, d = 0) => ({ hidden: {}, show: { transition: { staggerChildren: s, delayChildren: d } } });
export const fadeUp = { hidden: { opacity: 0, y: 36 }, show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } } };

/** Splits a heading into words that rise into place one by one. */
export function SplitWords({ text, className, wordClass, delay = 0, as = 'span' }) {
  const M = motion[as];
  return (
    <M className={className} initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger(0.06, delay)} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '0.08em' }} aria-hidden>
          <motion.span className={wordClass} style={{ display: 'inline-block', marginRight: '0.24em' }} variants={{ hidden: { y: '110%' }, show: { y: 0, transition: { duration: 0.8, ease } } }}>
            {w}
          </motion.span>
        </span>
      ))}
    </M>
  );
}

/** Animated number that counts up once visible. */
export function CountUp({ to, duration = 2, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration, ease: 'easeOut', onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, duration]);
  return <span ref={ref}>{val}{suffix && <span>{suffix}</span>}</span>;
}

/** Pulls its child toward the cursor a little. */
export function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const reduce = useReducedMotion();
  const move = (e) => {
    if (reduce) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength);
  };
  return (
    <motion.div ref={ref} style={{ x, y, display: 'inline-flex' }} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.div>
  );
}

/** Card with 3D tilt + a spotlight that follows the cursor. */
export function SpotCard({ children, className = '', ...rest }) {
  const ref = useRef(null);
  const rx = useSpring(0, { stiffness: 150, damping: 15 });
  const ry = useSpring(0, { stiffness: 150, damping: 15 });
  const move = (e) => {
    const el = ref.current; const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${px * 100}%`); el.style.setProperty('--my', `${py * 100}%`);
    ry.set((px - 0.5) * 10); rx.set((0.5 - py) * 10);
  };
  return (
    <motion.div ref={ref} className={`spot-card ${className}`} style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={move} onMouseLeave={() => { rx.set(0); ry.set(0); }} {...rest}>
      <div className="spot" />
      {children}
    </motion.div>
  );
}

/** Soft soap bubbles drifting upward. */
export function Bubbles({ count = 14 }) {
  const reduce = useReducedMotion();
  const [items] = useState(() => Array.from({ length: count }, (_, i) => ({
    id: i, size: 14 + Math.random() * 60, left: Math.random() * 100,
    delay: Math.random() * 8, dur: 10 + Math.random() * 10, drift: (Math.random() - 0.5) * 80,
  })));
  if (reduce) return null;
  return items.map((b) => (
    <motion.span key={b.id} className="bubble"
      style={{ width: b.size, height: b.size, left: `${b.left}%`, bottom: -80 }}
      animate={{ y: [0, -900], x: [0, b.drift, 0], opacity: [0, 0.9, 0.9, 0] }}
      transition={{ duration: b.dur, delay: b.delay, repeat: Infinity, ease: 'linear' }} />
  ));
}

export function SectionHeading({ eyebrow, title, accent, text, center, light, icon }) {
  return (
    <div className={`heading ${center ? 'center' : ''} ${light ? 'light' : ''}`}>
      <Reveal y={20}><span className={`eyebrow ${light ? 'dark' : ''}`}>{icon}{eyebrow}</span></Reveal>
      <h2>
        <SplitWords text={title} />
        {accent && <> <SplitWords text={accent} wordClass="grad-text" delay={0.15} /></>}
      </h2>
      {text && <Reveal delay={0.2} y={20}><p>{text}</p></Reveal>}
    </div>
  );
}
