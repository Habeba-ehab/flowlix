import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeatureCardsSection from './components/FeatureCardsSection';
import CounterSection from './components/CounterSection';
import HorizontalScrollSection from './components/HorizontalScrollSection';
import FAQAccordionSection from './components/FAQAccordionSection';
import CTABannerSection from './components/CTABannerSection';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-neutral-100 selection:bg-accent/30 selection:text-white">
      {/* Premium Glassmorphic Navbar */}
      <Navbar />

      {/* Main content layouts */}
      <main>
        {/* Section 1: Hero Section */}
        <HeroSection />

        {/* Section 2: Animated Feature Cards */}
        <FeatureCardsSection />

        {/* Section 3: GSAP Counter Section */}
        <CounterSection />

        {/* Section 4: Horizontal Scroll Section */}
        <HorizontalScrollSection />

        {/* Section 5: Framer Motion Accordion FAQ */}
        <FAQAccordionSection />

        {/* Section 6: CTA Banner */}
        <CTABannerSection />
      </main>

      {/* Footer */}
      <footer className="bg-neutral-950 py-12 px-6 border-t border-neutral-900 text-center">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-neutral-500 text-sm">
            &copy; {new Date().getFullYear()} UI Component Showcase. All rights reserved.
          </p>
          <div className="flex space-x-6 text-neutral-400 text-sm">
            <span className="hover:text-white transition-colors cursor-default">React</span>
            <span className="hover:text-white transition-colors cursor-default">Tailwind CSS</span>
            <span className="hover:text-white transition-colors cursor-default">GSAP</span>
            <span className="hover:text-white transition-colors cursor-default">Framer Motion</span>
            <span className="hover:text-white transition-colors cursor-default">Three.js</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
