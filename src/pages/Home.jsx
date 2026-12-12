import { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Phone } from 'lucide-react';
import { BUSINESS } from '../lib/config';
import { Loader, ScrollProgress, TopBar, Navbar } from '../components/Header';
import Hero from '../components/Hero';
import { Marquee, Stats, Services, Industries, Process, WhyUs, Areas, FAQ, CTABand, Footer } from '../components/Sections';
import { Work, Testimonials, QuoteForm } from '../components/Dynamic';

export default function Home() {
  const [loading, setLoading] = useState(true);
  const done = useCallback(() => setLoading(false), []);
  return (
    <>
      <AnimatePresence>{loading && <Loader onDone={done} />}</AnimatePresence>
      <ScrollProgress />
      <TopBar />
      <Navbar />
      <main>
        <Hero ready />
        <Marquee />
        <Services />
        <Stats />
        <Industries />
        <Process />
        <WhyUs />
        <Work />
        <Testimonials />
        <Areas />
        <FAQ />
        <CTABand />
        <QuoteForm />
      </main>
      <Footer />
      <a href={BUSINESS.phoneHref} className="fab-call" aria-label={`Call ${BUSINESS.phone}`}><Phone size={24} /></a>
    </>
  );
}
