import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StatItem {
  targetValue: number;
  suffix: string;
  prefix?: string;
  decimals?: number;
  label: string;
}

const stats: StatItem[] = [
  { targetValue: 50000, suffix: "+", label: "Teams", decimals: 0 },
  { targetValue: 12, suffix: "M+", label: "Tasks Automated", decimals: 0 },
  { targetValue: 10, suffix: "hrs", label: "Saved Per Week", decimals: 0 },
];

export default function CounterSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const elementsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    stats.forEach((stat, idx) => {
      const el = elementsRef.current[idx];
      if (!el) return;

      const obj = { val: 0 };
      
      gsap.to(obj, {
        val: stat.targetValue,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        onUpdate: () => {
          if (el) {
            const valFormatted = stat.targetValue >= 1000
              ? Math.round(obj.val).toLocaleString()
              : obj.val.toFixed(stat.decimals || 0);
            el.innerText = valFormatted;
          }
        },
      });
    });
  }, []);

  return (
    <section 
      ref={containerRef}
      className="bg-neutral-950 py-24 px-6 border-b border-neutral-900"
      id="stats"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        {stats.map((stat, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <span className="text-5xl sm:text-7xl font-extrabold text-white font-sans flex items-center will-change-transform">
              {stat.prefix}
              <span
                ref={(el) => {
                  elementsRef.current[idx] = el;
                }}
              >
                0
              </span>
              <span className="text-accent">{stat.suffix}</span>
            </span>
            <span className="mt-3 text-neutral-400 font-medium tracking-wide uppercase text-sm">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
