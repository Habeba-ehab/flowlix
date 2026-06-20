import React from 'react';

export default function Navbar() {
  const navItems = [
    { label: 'Hero', id: 'hero' },
    { label: 'Features', id: 'features' },
    { label: 'Metrics', id: 'stats' },
    { label: 'Process', id: 'cta' },
    { label: 'FAQ', id: 'faq' },
  ];

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-neutral-950/70 backdrop-blur-md border-b border-neutral-900 px-6 py-4 transition-all duration-300">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center font-bold text-white shadow-md shadow-accent/20">
            F
          </div>
          <span className="text-xl font-bold tracking-wider text-white">Flowlix</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleScroll(item.id)}
              className="text-sm font-medium text-neutral-400 hover:text-white transition-colors duration-200"
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => handleScroll('cta')}
          className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-accent border border-accent/20 rounded-lg bg-accent/5 hover:bg-accent hover:text-white hover:border-accent transition-all duration-300 active:scale-95"
        >
          Get Started
        </button>
      </div>
    </nav>
  );
}
