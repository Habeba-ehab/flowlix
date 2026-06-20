import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cpu, Zap, Shield } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: <Zap className="w-8 h-8 text-accent" />,
    title: "Smart Workflows",
    description: "Build powerful automations in minutes. Just describe what you want and Flowlix does the rest.",
  },
  {
    icon: <Cpu className="w-8 h-8 text-accent" />,
    title: "100+ Integrations",
    description: "Connect Slack, Notion, Gmail, GitHub, and more. Everything your team already uses.",
  },
  {
    icon: <Shield className="w-8 h-8 text-accent" />,
    title: "AI That Learns",
    description: "Flowlix gets smarter over time, suggesting new automations based on how your team works.",
  },
];

export default function FeatureCardsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;
    
    const cards = cardsRef.current.children;
    
    gsap.fromTo(
      cards,
      {
        opacity: 0,
        y: 60,
      },
      {
        opacity: 1,
        y: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cardsRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative bg-[#0a0a0a] py-32 px-6 border-b border-neutral-900"
      id="features"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4">
            Interactive Capabilities
          </h2>
          <p className="text-neutral-400 max-w-lg mx-auto">
            Experience our premium component architecture, engineered for fluid motion and rich styling.
          </p>
        </div>

        <div 
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group relative p-8 bg-neutral-950 border border-neutral-800 rounded-2xl transition-all duration-300 hover:border-accent/40 hover:-translate-y-2 hover:shadow-[0_10px_30px_-15px_rgba(99,102,241,0.2)] will-change-transform"
            >
              {/* Background gradient flare on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="mb-6 p-4 w-fit bg-neutral-900 border border-neutral-800 rounded-xl group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              
              <p className="text-neutral-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
