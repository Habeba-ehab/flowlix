import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface PanelItem {
  id: string;
  title: string;
  step: string;
  color: string;
  description: string;
  content: string[];
}

const panels: PanelItem[] = [
  {
    id: "01",
    step: "Onboarding",
    title: "Get Setup in Minutes",
    color: "from-blue-600 to-indigo-600",
    description: "Follow our simple guide to get your first workflow active. We walk you through every step to ensure your workflows are running.",
    content: [
      "✓ Connect your tools",
      "✓ Set your first trigger",
      "✓ Invite your team",
      "→ First automation running"
    ]
  },
  {
    id: "02",
    step: "Integrations",
    title: "Connect All Your Tools",
    color: "from-indigo-600 to-purple-600",
    description: "Flowlix fits perfectly into your existing stack, syncing data across all platforms without any APIs or custom scripts.",
    content: [
      "✓ Slack",
      "✓ Notion",
      "✓ Gmail",
      "✓ GitHub",
      "✓ Stripe"
    ]
  },
  {
    id: "03",
    step: "Analytics",
    title: "Track Real-Time Impact",
    color: "from-purple-600 to-pink-600",
    description: "Monitor your efficiency gains, check task completion rates, and observe the hours saved daily by automated workflows.",
    content: [
      "Tasks automated: 1,240",
      "Time saved: 48hrs",
      "Success rate: 99.8%"
    ]
  },
  {
    id: "04",
    step: "Security",
    title: "Enterprise-Grade Safety",
    color: "from-pink-600 to-rose-600",
    description: "Your team's safety is our priority. We maintain strict certifications and encryption layers across all active pipelines.",
    content: [
      "✓ End-to-end encrypted",
      "✓ SOC 2 Certified",
      "✓ 2FA Enabled",
      "✓ GDPR Compliant"
    ]
  },
];

export default function HorizontalScrollSection() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !triggerRef.current) return;

    const panelsCount = panels.length;
    const pin = gsap.fromTo(
      containerRef.current,
      {
        xPercent: 0,
      },
      {
        xPercent: -75,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerRef.current,
          pin: true,
          scrub: 0.5,
          start: 'top top',
          end: () => `+=${containerRef.current?.offsetWidth}`,
          invalidateOnRefresh: true,
        },
      }
    );

    return () => {
      pin.scrollTrigger?.kill();
    };
  }, []);

  return (
    <div ref={triggerRef} className="relative bg-[#0a0a0a] overflow-hidden">
      {/* Scroll indicator overlay */}
      <div className="absolute top-10 left-6 md:left-12 z-20 pointer-events-none">
        <span className="text-xs uppercase tracking-widest text-accent font-semibold bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
          Scroll Down to Pan
        </span>
      </div>

      <div 
        ref={containerRef} 
        className="flex h-screen w-[400vw] will-change-transform"
      >
        {panels.map((panel) => (
          <div
            key={panel.id}
            className="horizontal-panel w-screen h-screen flex-shrink-0 flex items-center justify-center bg-[#0a0a0a] px-6 will-change-transform"
          >
            <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-8xl font-black text-neutral-800 tracking-tighter block mb-2">
                  {panel.id}
                </span>
                <span className="text-accent font-semibold tracking-wider uppercase text-sm block mb-4">
                  {panel.step}
                </span>
                <h3 className="text-3xl sm:text-5xl font-bold text-white mb-6 leading-tight">
                  {panel.title}
                </h3>
                <p className="text-neutral-400 text-lg leading-relaxed">
                  {panel.description}
                </p>
              </div>
              <div className="relative aspect-video rounded-3xl overflow-hidden group shadow-2xl shadow-black/50 border border-neutral-800 will-change-transform">
                <div className={`absolute inset-0 bg-gradient-to-tr ${panel.color} opacity-25`} />
                <div className="absolute inset-0 flex items-center justify-center bg-neutral-950/85 backdrop-blur-md">
                  <div className="text-left p-8 w-full max-w-sm">
                    <div className="w-12 h-1 bg-accent/85 rounded mb-6" />
                    <ul className="space-y-3 font-mono text-sm text-neutral-300">
                      {panel.content.map((line, idx) => (
                        <li 
                          key={idx}
                          className={line.startsWith('→') ? 'text-accent font-bold pl-2' : ''}
                        >
                          {line}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
