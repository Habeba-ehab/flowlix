import React, { useEffect, useRef, useState, Suspense } from 'react';
import { gsap } from 'gsap';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// 3D Particles component for background
function BackgroundParticles() {
  const ref = useRef<THREE.Points>(null);
  
  const [positions] = useState(() => {
    const arr = new Float32Array(150 * 3);
    for (let i = 0; i < 150; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  });

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.getElapsedTime() * 0.02;
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.03;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#6366f1"
          size={0.05}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.5}
        />
      </Points>
    </group>
  );
}

// Optimized 3D Rotating Low-poly Icosahedron Component
function RotatingIcosahedron() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.15;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <icosahedronGeometry args={[1.5, 1]} />
      <meshStandardMaterial
        color="#6366f1"
        wireframe
        emissive="#4f46e5"
        emissiveIntensity={0.6}
        roughness={0.2}
      />
    </mesh>
  );
}

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  
  const [isMobile, setIsMobile] = useState(false);
  const [isIntersecting, setIsIntersecting] = useState(true);

  // Check screen size for mobile responsiveness
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Performance optimization: Stop rendering R3F Canvas when out of view
  useEffect(() => {
    if (!containerRef.current) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // GSAP Text Reveal and Fade-In Animations
  useEffect(() => {
    if (!headlineRef.current) return;
    
    const text = headlineRef.current.innerText;
    headlineRef.current.innerHTML = text
      .split(' ')
      .map(word => `<span class="inline-block opacity-0 translate-y-8 will-change-transform">${word}</span>`)
      .join(' ');

    const words = headlineRef.current.querySelectorAll('span');
    
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    
    tl.to(words, {
      opacity: 1,
      y: 0,
      stagger: 0.1,
      duration: 1.2,
    })
    .to(subtitleRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
    }, '-=0.8')
    .to(buttonsRef.current, {
      opacity: 1,
      scale: 1,
      duration: 0.6,
      ease: 'back.out(1.7)',
    }, '-=0.6');
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center bg-[#0a0a0a] overflow-hidden px-6 py-20"
      id="hero"
    >
      {/* React Three Fiber Background - Disabled on mobile and when scrolled out of view */}
      {!isMobile && isIntersecting && (
        <div className="absolute inset-0 w-full h-full pointer-events-none opacity-40 z-0">
          <Canvas camera={{ position: [0, 0, 5], fov: 60 }} gl={{ powerPreference: "high-performance", antialias: false }}>
            <ambientLight intensity={0.6} />
            <pointLight position={[10, 10, 10]} intensity={1.5} />
            <Suspense fallback={null}>
              <RotatingIcosahedron />
              <BackgroundParticles />
            </Suspense>
          </Canvas>
        </div>
      )}

      {/* Hero content */}
      <div className="relative max-w-4xl mx-auto text-center z-10 flex flex-col items-center">
        <span className="px-3 py-1 text-xs font-semibold tracking-wider text-accent uppercase bg-accent/10 border border-accent/20 rounded-full mb-6 animate-pulse">
          AI-Powered Automation
        </span>
        
        <h1 
          ref={headlineRef}
          className="text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tight text-white mb-6 leading-tight select-none"
        >
          Automate Your Work. Focus on What Matters.
        </h1>
        
        <p 
          ref={subtitleRef}
          className="text-lg sm:text-xl text-neutral-400 max-w-2xl mb-10 opacity-0 translate-y-4 will-change-transform"
        >
          Flowlix connects your tools, automates repetitive tasks, and saves your team 10+ hours every week — no coding required.
        </p>
        
        <div
          ref={buttonsRef}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center opacity-0 scale-90 will-change-transform"
        >
          <button
            onClick={() => {
              document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group relative px-8 py-4 bg-accent text-white font-semibold rounded-xl overflow-hidden shadow-lg shadow-accent/20 transition-all duration-300 hover:shadow-accent/40 active:scale-95"
          >
            <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            Start Free Trial
          </button>
          
          <button
            onClick={() => {
              document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-4 bg-neutral-900 border border-neutral-800 text-white font-semibold rounded-xl transition-all duration-300 hover:bg-neutral-850 hover:border-neutral-700 active:scale-95"
          >
            See It In Action
          </button>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
    </section>
  );
}
