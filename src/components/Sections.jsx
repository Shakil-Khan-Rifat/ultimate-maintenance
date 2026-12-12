import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  Sun, Building2, Wind, MonitorCog, UtensilsCrossed, Gem, CheckCircle2, ArrowRight, Stethoscope, GraduationCap,
  Warehouse, Store, Landmark, Vault, HardHat, Home, Sparkles, ClipboardList, CalendarCheck, ShieldCheck, Leaf, SlidersHorizontal,
  Users, MapPin, Plus, Minus, Phone, Mail, Globe, Lock, MessageSquareText,
} from 'lucide-react';
import { BUSINESS, AREAS, BASE, asset } from '../lib/config';
import { Reveal, SectionHeading, SpotCard, CountUp, stagger, fadeUp, Magnetic, ease } from './motion';

/* ---------------- Marquee ---------------- */
const MARQ = ['Office Buildings', 'Government Facilities', 'Medical Facilities', 'Schools', 'Warehouses', 'Restaurants', 'Retail Shops', 'Banks', 'Post-Construction', 'Boise', 'Meridian', 'Nampa', 'Eagle', 'Salt Lake City', 'Colorado'];
export function Marquee() {
  return (
    <div className="marquee" aria-hidden>
      <motion.div className="marquee-track" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}>
        {[...MARQ, ...MARQ].map((m, i) => <span className="marquee-item" key={i}><Sparkles size={20} /> {m}</span>)}
      </motion.div>
    </div>
  );
}

/* ---------------- Stats ---------------- */
export function Stats() {
  const items = [[3, '', 'States served — Idaho, Utah & Colorado'], [8, '+', 'Facility types we specialize in'], [7, '', 'Days a week scheduling available'], [100, '%', 'Commitment to your satisfaction']];
  return (
    <section className="section-tight" style={{ background: 'var(--ice)' }}>
      <motion.div className="container stats" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} variants={stagger(0.12)}>
        {items.map(([n, s, t]) => (
          <motion.div className="stat" key={t} variants={fadeUp} whileHover={{ y: -6 }}>
            <div className="stat-num"><CountUp to={n} suffix={s} /></div>
            <p>{t}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

/* ---------------- Services ---------------- */
const SERVICES = [
  [Sun, 'Daytime Cleaning', 'Discreet crews keep lobbies, restrooms and common areas fresh during business hours without disrupting your team.'],
  [Building2, 'Commercial & Government Cleaning', 'Recurring janitorial programs for offices, public buildings and facilities of every size, including government contracts. Nightly, weekly or custom.'],
  [Wind, 'Dusting & Window Washing', 'High and low dusting, vents, blinds, glass partitions and streak-free interior windows.'],
  [MonitorCog, 'Office System Cleaning', 'Careful cleaning of desks, keyboards, phones, monitors and shared tech — the germ hot-spots.'],
  [UtensilsCrossed, 'Kitchen & Restroom Care', 'Disinfecting, descaling and full restocking of soap, paper and supplies so you never run out.'],
  [Gem, 'Specialty Services', 'Floor scrubbing & burnishing, carpet care, post-construction and move-in / move-out deep cleans.'],
];
export function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHeading eyebrow="Our Services" title="Everything your facility needs," accent="handled by one team." text="From daily janitorial to deep specialty cleans, we build a program around your space, your hours and your standards." center />
        <motion.div className="services-grid" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} variants={stagger(0.1)}>
          {SERVICES.map(([Icon, title, text], i) => (
            <motion.div key={title} variants={fadeUp}>
              <SpotCard>
                <span className="num">0{i + 1}</span>
                <motion.div className="svc-icon" whileHover={{ rotate: -8, scale: 1.08 }}><Icon size={28} /></motion.div>
                <h3>{title}</h3>
                <p>{text}</p>
                <a href="#quote" className="svc-link">Request this service <ArrowRight size={16} /></a>
              </SpotCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Industries ---------------- */
// High-resolution photos from Unsplash (free for commercial use under the Unsplash License).
const hd = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=80`;
const INDUSTRIES = [
  { icon: Building2, name: 'Office Buildings', img: hd('1556761175-4b46a572b786'), text: 'A clean office is a productive office. We handle workstations, conference rooms, breakrooms and restrooms so your team walks into a fresh space every morning.', points: ['Desk, phone & keyboard sanitizing', 'Breakroom & kitchen cleaning', 'Trash, recycling & restocking'] },
  { icon: Landmark, name: 'Government', img: hd('1783733628473-ed17ce3c56b8'), text: 'We take on government cleaning contracts for public buildings and agency offices, with reliable crews, consistent quality and the documentation public facilities expect.', points: ['Public lobbies, offices & restrooms', 'Scheduled, contract-based service', 'Dependable, accountable crews'] },
  { icon: Stethoscope, name: 'Medical Facilities', img: hd('1777269749032-d8d458ae594d'), text: 'Clinics, dental and medical offices demand meticulous attention. We follow strict disinfection routines on high-touch surfaces and patient areas.', points: ['High-touch disinfection protocols', 'Waiting room & exam room care', 'Restroom sanitation & restock'] },
  { icon: GraduationCap, name: 'Schools', img: hd('1580582932707-520aed937b7b'), text: 'Healthy classrooms help students and staff thrive. We clean desks, halls, gyms and cafeterias with products that are safe for kids.', points: ['Classroom desk & surface cleaning', 'Hallway & gym floor care', 'Cafeteria and restroom cleaning'] },
  { icon: Warehouse, name: 'Warehouses', img: hd('1644079446600-219068676743'), text: 'Big spaces, heavy traffic. We keep industrial floors, offices and employee areas safe, tidy and compliant.', points: ['Floor scrubbing & sweeping', 'Breakroom & locker rooms', 'Office & dock area cleaning'] },
  { icon: UtensilsCrossed, name: 'Restaurants', img: hd('1517248135467-4c7edcad34c4'), text: 'Make a great first impression front-of-house and keep back-of-house spotless with after-hours detail cleaning.', points: ['Dining room & glass detailing', 'Kitchen degreasing support', 'Restroom deep cleaning'] },
  { icon: Store, name: 'Retail Shops', img: hd('1771033834141-023d630b3965'), text: 'Shoppers notice clean. We polish displays, floors, entrances and fitting rooms so your products shine.', points: ['Entrance & window glass', 'Floor care for high traffic', 'Fitting rooms & restrooms'] },
  { icon: Vault, name: 'Banks', img: hd('1768270181430-3e3672a32283'), text: 'Professional, dependable cleaning for financial branches — with discreet crews who respect secure areas.', points: ['Lobby & teller line detailing', 'Glass & counter sanitizing', 'Scheduled after-hours service'] },
  { icon: HardHat, name: 'Post-Construction', img: hd('1718816281270-ed6ef8357859'), text: 'Turn a job site into a move-in-ready space. We remove dust and debris from every surface, top to bottom.', points: ['Fine dust removal on all surfaces', 'Window, fixture & floor detail', 'Final walkthrough ready'] },
  { icon: Home, name: 'Homes', img: hd('1758273238415-01ec03d9ef27'), text: 'We make your home sparkle and shine, ensuring a pristine and comfortable living space — every time.', points: ['Recurring home cleaning', 'Deep & move-in/out cleans', 'Kitchens, baths & floors'] },
];
export function Industries() {
  const [active, setActive] = useState(0);
  const ind = INDUSTRIES[active];
  // Warm the cache so switching tabs shows the next photo instantly.
  useEffect(() => { INDUSTRIES.forEach((i) => { new Image().src = i.img; }); }, []);
  return (
    <section className="section industries" id="industries">
      <div className="container">
        <SectionHeading light eyebrow="Spaces We Clean" title="Tailored cleaning for" accent="every kind of facility." text="Office buildings, government facilities, medical facilities, schools, warehouses, restaurants, shops, banks, post-construction and more." />
        <div className="ind-wrap">
          <div className="ind-tabs" role="tablist">
            {INDUSTRIES.map((it, i) => (
              <button key={it.name} role="tab" aria-selected={i === active} className={`ind-tab ${i === active ? 'active' : ''}`} onClick={() => setActive(i)}>
                {i === active && <motion.span layoutId="indpill" className="pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <it.icon size={20} /> <span>{it.name}</span>
              </button>
            ))}
          </div>
          <Reveal className="ind-panel" y={30}>
            <div className="ind-img">
              <AnimatePresence mode="popLayout">
                <motion.img key={ind.img + active} src={asset(ind.img)} alt={ind.name} initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease }} />
              </AnimatePresence>
            </div>
            <div className="ind-body">
              <AnimatePresence mode="wait">
                <motion.div key={active} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45, ease }}>
                  <span className="eyebrow dark"><ind.icon size={14} /> {ind.name}</span>
                  <h3>{ind.name} cleaning</h3>
                  <p style={{ color: '#b8c7de', marginBottom: 22 }}>{ind.text}</p>
                  <ul className="check-list">
                    {ind.points.map((p, i) => (
                      <motion.li key={p} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.08 }}><CheckCircle2 size={20} /> {p}</motion.li>
                    ))}
                  </ul>
                  <a href="#quote" className="btn btn-sky">Get a {ind.name.toLowerCase()} quote <ArrowRight size={18} /></a>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */
const STEPS = [
  [Phone, 'Reach out', 'Call, email or send the quick quote form. We respond fast — usually the same business day.'],
  [ClipboardList, 'Free walkthrough', 'We visit your facility, learn your priorities and build a custom cleaning checklist.'],
  [CalendarCheck, 'Your schedule', 'Daytime, after-hours or weekends — pick the frequency and timing that fits your business.'],
  [ShieldCheck, 'Consistent quality', 'The same trained crew, regular quality checks and a direct line to us whenever you need it.'],
];
export function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section className="section" id="process">
      <div className="container">
        <SectionHeading eyebrow="How It Works" title="The Ultimate Clean" accent="process." text="Getting started is simple. Four steps to a cleaner, healthier facility." center />
        <div className="process" ref={ref}>
          <div className="process-line"><motion.span style={{ scaleX }} /></div>
          {STEPS.map(([Icon, t, p], i) => (
            <Reveal className="step" key={t} delay={i * 0.12}>
              <motion.div className="step-dot" whileHover={{ scale: 1.1, rotate: 6 }}><Icon size={32} /><b>{i + 1}</b></motion.div>
              <h3>{t}</h3>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Why us ---------------- */
export function WhyUs() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yA = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const yB = useTransform(scrollYProgress, [0, 1], [-30, 80]);
  const yC = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const feats = [
    [Leaf, 'Eco-Friendly Products', 'Green-certified solutions that are tough on dirt and gentle on people, pets and the planet.'],
    [SlidersHorizontal, 'Customizable Plans', 'Pick the services, frequency and hours. Change them anytime as your needs grow.'],
    [Users, 'Experienced Team', 'Trained, professional cleaners who take pride in the details others miss.'],
    [MessageSquareText, 'Easy Communication', 'One call or text reaches us directly — no call centers, no runaround.'],
  ];
  return (
    <section className="section why" id="why" ref={ref}>
      <div className="container why-grid">
        <div className="why-collage">
          <motion.div className="ph ph-a" style={{ y: yA }}><img src={hd('1687840936382-7333b7d26fca')} alt="Cleaner sanitizing a table with spray and gloves" /></motion.div>
          <motion.div className="ph ph-b" style={{ y: yB }}><img src={hd('1580842402762-6f5868c17412')} alt="Janitorial cart being pushed down a hallway" /></motion.div>
          <motion.div className="ph ph-c" style={{ y: yC }}><img src={hd('1713110824336-f78c320dcf8e')} alt="Dusting with a feather duster" /></motion.div>
          <Reveal className="why-badge" x={-30} y={0} delay={0.3}>
            <Sparkles size={30} color="var(--sky-300)" />
            <div><strong>Spotless</strong><div style={{ fontSize: 13, color: '#b8c7de' }}>results, every visit</div></div>
          </Reveal>
        </div>
        <div>
          <SectionHeading eyebrow="Why Choose Us" title="Tired of dealing with" accent="cleaning issues?" text="Missed trash, dusty desks, empty soap dispensers — we've heard it all. Ultimate Maintenance brings reliability back to commercial cleaning." />
          <motion.div className="feature-list" style={{ marginTop: -24 }} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }} variants={stagger(0.1)}>
            {feats.map(([I, t, p]) => (
              <motion.div className="feature" key={t} variants={fadeUp}>
                <span className="ico"><I size={24} /></span>
                <div><h4>{t}</h4><p>{p}</p></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Areas ---------------- */
export function Areas() {
  return (
    <section className="section" id="areas" style={{ background: 'var(--ice)' }}>
      <div className="container">
        <SectionHeading eyebrow="Service Areas" icon={<MapPin size={14} />} title="Proudly cleaning across" accent="Idaho, Utah & Colorado." text="Based in the Treasure Valley and growing across the Mountain West. Don't see your city? Call us — we likely cover it." center />
        <motion.div className="areas-grid" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} variants={stagger(0.12)}>
          {AREAS.map((a) => (
            <motion.div key={a.state} className={`area-card ${a.hq ? 'hq' : ''}`} variants={fadeUp} whileHover={{ y: -8 }}>
              <span className="abbr">{a.abbr}</span>
              <span className="pin"><MapPin size={22} /></span>
              <h3>{a.state}{a.hq && <span style={{ fontSize: 13, marginLeft: 10, verticalAlign: 'middle', color: 'var(--sky-300)', fontFamily: 'var(--font-body)', letterSpacing: '.1em' }}>HQ</span>}</h3>
              <p>{a.note}</p>
              <motion.div className="chips" variants={stagger(0.05, 0.2)}>
                {[...a.cities, ...(a.hq ? ['All of Idaho'] : [])].map((c) => (
                  <motion.span key={c} className="chip" variants={{ hidden: { opacity: 0, scale: 0.6 }, show: { opacity: 1, scale: 1 } }}><MapPin size={13} /> {c}</motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
const FAQS = [
  ['What types of facilities do you clean?', 'Office buildings, government facilities, medical facilities, schools, warehouses, restaurants, retail shops, banks, post-construction sites and homes. If you have a space that needs cleaning, ask us.'],
  ['Do you take government contracts?', 'Yes. We clean government and public-sector facilities, and we welcome government cleaning contracts. Contact us to discuss the scope, schedule and requirements of your contract.'],
  ['Which areas do you serve?', 'Boise, Meridian, Nampa, Kuna, Eagle, Caldwell and communities across Idaho, plus Salt Lake City, Utah and locations in Colorado.'],
  ['Can you clean during business hours or after hours?', 'Yes. We offer daytime cleaning, evening and overnight service, and weekend visits — whatever keeps your business running smoothly.'],
  ['How is pricing determined?', 'Pricing depends on square footage, the services you need and how often. We provide a free walkthrough and a clear, custom quote with no surprises.'],
  ['Do you bring your own supplies and equipment?', 'We do. Our crews arrive with professional equipment and eco-friendly cleaning products. We can also restock your paper goods and soap.'],
  ['Do I need a long-term contract?', 'Our plans are customizable. Talk with us about the schedule and commitment that work best for you.'],
];
export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section" id="faq">
      <div className="container faq-grid">
        <div className="faq-side">
          <SectionHeading eyebrow="FAQ" title="Questions?" accent="We've got answers." text="Everything you need to know before your first clean." />
          <Reveal className="faq-cta" delay={0.2}>
            <h4>Still have a question?</h4>
            <p>Talk to a real person — we're happy to help.</p>
            <a href={BUSINESS.phoneHref} className="btn"><Phone size={17} /> {BUSINESS.phone}</a>
          </Reveal>
        </div>
        <div>
          {FAQS.map(([q, a], i) => (
            <Reveal className="faq-item" key={q} delay={i * 0.05} y={20}>
              <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                {q}
                <motion.span className="pm" animate={{ rotate: open === i ? 180 : 0 }}>{open === i ? <Minus size={18} /> : <Plus size={18} />}</motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div className="faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease }}>
                    <p>{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CTA + Footer ---------------- */
export function CTABand() {
  return (
    <section className="section-tight">
      <div className="container">
        <Reveal className="cta-band" y={50}>
          <motion.span className="shine" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 6, repeat: Infinity }} />
          <div style={{ position: 'relative' }}>
            <h2>Ready for a cleaner, healthier workplace?</h2>
            <p>Free walkthrough &amp; quote · Flexible scheduling · Eco-friendly products</p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', position: 'relative' }}>
            <Magnetic><a href="#quote" className="btn">Get My Free Quote <ArrowRight size={18} /></a></Magnetic>
            <Magnetic><a href={BUSINESS.phoneHref} className="btn btn-outline"><Phone size={18} /> Call Now</a></Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src={asset('/images/logo-light.png')} alt={BUSINESS.name} />
          <p>Professional commercial, government, janitorial and residential cleaning across Idaho, Salt Lake City and Colorado.</p>
        </div>
        <div>
          <h4>Services</h4>
          <ul>{['Daytime cleaning', 'Commercial cleaning', 'Government contracts', 'Dusting & windows', 'Office system cleaning', 'Kitchen & restroom', 'Specialty services'].map((s) => <li key={s}><a href="#services">{s}</a></li>)}</ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>{[['Industries', '#industries'], ['Our Work', '#work'], ['Reviews', '#reviews'], ['Service Areas', '#areas'], ['FAQ', '#faq'], ['Free Quote', '#quote']].map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href={BUSINESS.phoneHref}><Phone size={16} /> {BUSINESS.phone}</a></li>
            <li><a href={`mailto:${BUSINESS.email}`}><Mail size={16} /> {BUSINESS.email}</a></li>
            <li><span><Globe size={16} /> {BUSINESS.website}</span></li>
            <li><span><MapPin size={16} /> Boise, Idaho</span></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</span>
        <a href={BASE + 'admin'} style={{ display: 'inline-flex', gap: 6, alignItems: 'center', opacity: 0.6 }}><Lock size={13} /> Team login</a>
      </div>
    </footer>
  );
}
