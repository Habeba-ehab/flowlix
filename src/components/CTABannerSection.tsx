import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CTABannerSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    )
    .fromTo(
      textRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo(
      btnRef.current,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' },
      '-=0.3'
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-neutral-950 py-32 px-6 overflow-hidden flex items-center justify-center border-b border-neutral-900"
      id="cta"
    >
      {/* Animated gradient background mesh */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute -top-[40%] -left-[20%] w-[80%] h-[80%] rounded-full bg-gradient-to-tr from-accent/40 to-indigo-800/10 blur-[120px] animate-[pulse_8s_infinite_alternate]" />
        <div className="absolute -bottom-[40%] -right-[20%] w-[80%] h-[80%] rounded-full bg-gradient-to-br from-indigo-700/30 to-purple-800/10 blur-[120px] animate-[pulse_10s_infinite_alternate]" />
      </div>

      <div className="relative max-w-4xl mx-auto text-center z-10">
        <h2
          ref={titleRef}
          className="text-4xl sm:text-6xl font-extrabold text-white mb-6 tracking-tight will-change-transform"
        >
          Ready to automate your workflow?
        </h2>
        
        <p
          ref={textRef}
          className="text-neutral-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed will-change-transform"
        >
          Join 50,000+ teams already saving time with Flowlix.
        </p>

        <button
          ref={btnRef}
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group relative px-8 py-4 bg-accent text-white font-semibold rounded-xl overflow-hidden shadow-lg shadow-accent/20 transition-all duration-300 hover:shadow-accent/40 hover:scale-105 active:scale-95 will-change-transform"
        >
          <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          Get Started Free
        </button>
      </div>
    </section>
  );
}
