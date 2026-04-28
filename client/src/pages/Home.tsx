import { useEffect, useRef } from 'react';

/**
 * Design Philosophy: Ethereal Romanticism Enhanced for Mobile
 * - Soft, elegant, romantic aesthetic
 * - Organic flower growth animations
 * - Dynamic spiral effects
 * - Gradient background with floating particles
 * - Tap-to-create interaction model
 * - Mobile-first optimized experience
 */

interface Flower {
  id: string;
  x: number;
  y: number;
  type: 'rose' | 'tulip' | 'daisy' | 'cherry';
  size: number;
  rotation: number;
  startTime: number;
  element?: HTMLDivElement;
}

interface Spiral {
  id: string;
  x: number;
  y: number;
  type: 'light' | 'medium' | 'dense';
  size: number;
  rotation: number;
  startTime: number;
  element?: HTMLDivElement;
}

interface Sparkle {
  id: string;
  x: number;
  y: number;
  element?: HTMLDivElement;
}

const FLOWER_TYPES = ['rose', 'tulip', 'daisy', 'cherry'] as const;
const SPIRAL_TYPES = ['light', 'medium', 'dense'] as const;
const FLOWER_DURATION = 4000; // ms
const SPIRAL_DURATION = 3500; // ms
const BLOOM_DELAY = 800; // ms before petals open

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const flowersRef = useRef<Map<string, Flower>>(new Map());
  const spiralsRef = useRef<Map<string, Spiral>>(new Map());
  const sparklesRef = useRef<Map<string, Sparkle>>(new Map());
  const particlesRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | undefined>(undefined);

  // Initialize particles on mount
  useEffect(() => {
    createParticles();
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // Create floating particles
  const createParticles = () => {
    if (!particlesRef.current) return;

    for (let i = 0; i < 15; i++) {
      const particle = document.createElement('div');
      const size = Math.random() * 4 + 2;
      const duration = Math.random() * 8 + 12;
      const delay = Math.random() * 2;
      const startX = Math.random() * 100;

      particle.className = 'particle';
      particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: radial-gradient(circle, rgba(212, 165, 165, 0.6), rgba(212, 165, 165, 0));
        border-radius: 50%;
        left: ${startX}%;
        top: -10px;
        pointer-events: none;
        animation: float ${duration}s linear ${delay}s infinite;
      `;

      particlesRef.current.appendChild(particle);
    }
  };

  // Create SVG spiral
  const createSpiralSVG = (type: string, size: number): SVGElement => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('width', size.toString());
    svg.setAttribute('height', size.toString());

    if (type === 'light') {
      // Light spiral - thin, delicate
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M 50 10 Q 70 15 75 35 Q 80 55 65 75 Q 50 85 35 75 Q 20 65 20 50 Q 20 35 35 30 Q 50 25 60 40');
      path.setAttribute('stroke', 'rgba(220, 140, 160, 0.7)');
      path.setAttribute('stroke-width', '1.5');
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke-linecap', 'round');
      path.style.opacity = '0';
      path.style.transition = 'opacity 0.5s ease-in';
      svg.appendChild(path);
    } else if (type === 'medium') {
      // Medium spiral - balanced
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M 50 5 Q 75 10 80 40 Q 85 70 60 85 Q 30 95 20 70 Q 10 45 30 25 Q 50 10 65 35');
      path.setAttribute('stroke', 'rgba(200, 150, 180, 0.8)');
      path.setAttribute('stroke-width', '2');
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke-linecap', 'round');
      path.style.opacity = '0';
      path.style.transition = 'opacity 0.5s ease-in';
      svg.appendChild(path);
    } else if (type === 'dense') {
      // Dense spiral - bold
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M 50 0 Q 85 5 90 45 Q 95 85 55 95 Q 15 100 10 60 Q 5 20 40 10 Q 70 5 75 40');
      path.setAttribute('stroke', 'rgba(180, 120, 150, 0.9)');
      path.setAttribute('stroke-width', '2.5');
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke-linecap', 'round');
      path.style.opacity = '0';
      path.style.transition = 'opacity 0.5s ease-in';
      svg.appendChild(path);
    }

    return svg;
  };

  // Create SVG flower
  const createFlowerSVG = (type: string, size: number): SVGElement => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('width', size.toString());
    svg.setAttribute('height', size.toString());
    svg.style.filter = 'drop-shadow(0 4px 8px rgba(212, 165, 165, 0.3))';

    if (type === 'rose') {
      // Rose with layered petals
      const petals = [
        { cx: 50, cy: 30, r: 12, opacity: 0.9 },
        { cx: 65, cy: 40, r: 11, opacity: 0.85 },
        { cx: 70, cy: 55, r: 10, opacity: 0.8 },
        { cx: 60, cy: 68, r: 11, opacity: 0.85 },
        { cx: 40, cy: 70, r: 10, opacity: 0.8 },
        { cx: 25, cy: 60, r: 11, opacity: 0.85 },
        { cx: 20, cy: 45, r: 10, opacity: 0.8 },
        { cx: 30, cy: 35, r: 11, opacity: 0.85 },
        { cx: 50, cy: 50, r: 8, opacity: 1 },
      ];

      petals.forEach((petal, i) => {
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', petal.cx.toString());
        circle.setAttribute('cy', petal.cy.toString());
        circle.setAttribute('r', petal.r.toString());
        circle.setAttribute('fill', `rgba(220, 100, 130, ${petal.opacity})`);
        circle.setAttribute('class', `petal petal-${i}`);
        circle.style.opacity = '0';
        circle.style.transition = `opacity 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 0.08}s`;
        svg.appendChild(circle);
      });

      // Stem
      const stem = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      stem.setAttribute('d', 'M 50 100 Q 48 80 50 60');
      stem.setAttribute('stroke', 'rgba(100, 150, 100, 0.6)');
      stem.setAttribute('stroke-width', '2');
      stem.setAttribute('fill', 'none');
      stem.style.opacity = '0';
      stem.style.transition = 'opacity 0.4s ease-in';
      svg.appendChild(stem);
    } else if (type === 'tulip') {
      // Tulip with pointed petals
      const petals = [
        { d: 'M 50 20 Q 45 35 50 55 Q 55 35 50 20', opacity: 0.9 },
        { d: 'M 50 20 Q 40 38 42 58 Q 50 40 50 20', opacity: 0.85 },
        { d: 'M 50 20 Q 60 38 58 58 Q 50 40 50 20', opacity: 0.85 },
      ];

      petals.forEach((petal, i) => {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', petal.d);
        path.setAttribute('fill', `rgba(220, 140, 100, ${petal.opacity})`);
        path.setAttribute('class', `petal petal-${i}`);
        path.style.opacity = '0';
        path.style.transition = `opacity 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 0.1}s`;
        svg.appendChild(path);
      });

      // Stem
      const stem = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      stem.setAttribute('d', 'M 50 100 Q 48 80 50 60');
      stem.setAttribute('stroke', 'rgba(100, 150, 100, 0.6)');
      stem.setAttribute('stroke-width', '2');
      stem.setAttribute('fill', 'none');
      stem.style.opacity = '0';
      stem.style.transition = 'opacity 0.4s ease-in';
      svg.appendChild(stem);
    } else if (type === 'daisy') {
      // Daisy with simple petals
      const petalCount = 8;
      const center = 50;
      const radius = 18;

      for (let i = 0; i < petalCount; i++) {
        const angle = (i / petalCount) * Math.PI * 2;
        const x = center + Math.cos(angle) * radius;
        const y = center + Math.sin(angle) * radius;

        const petal = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
        petal.setAttribute('cx', x.toString());
        petal.setAttribute('cy', y.toString());
        petal.setAttribute('rx', '6');
        petal.setAttribute('ry', '10');
        petal.setAttribute('fill', 'rgba(255, 240, 100, 0.9)');
        petal.setAttribute('transform', `rotate(${(angle * 180) / Math.PI} ${x} ${y})`);
        petal.setAttribute('class', `petal petal-${i}`);
        petal.style.opacity = '0';
        petal.style.transition = `opacity 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 0.05}s`;
        svg.appendChild(petal);
      }

      // Center
      const centerCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      centerCircle.setAttribute('cx', '50');
      centerCircle.setAttribute('cy', '50');
      centerCircle.setAttribute('r', '6');
      centerCircle.setAttribute('fill', 'rgba(200, 180, 80, 0.9)');
      centerCircle.style.opacity = '0';
      centerCircle.style.transition = 'opacity 0.4s ease-in';
      svg.appendChild(centerCircle);

      // Stem
      const stem = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      stem.setAttribute('d', 'M 50 100 Q 48 80 50 60');
      stem.setAttribute('stroke', 'rgba(100, 150, 100, 0.6)');
      stem.setAttribute('stroke-width', '2');
      stem.setAttribute('fill', 'none');
      stem.style.opacity = '0';
      stem.style.transition = 'opacity 0.4s ease-in';
      svg.appendChild(stem);
    } else if (type === 'cherry') {
      // Cherry blossom with delicate petals
      const petals = [
        { cx: 50, cy: 35, r: 8 },
        { cx: 62, cy: 45, r: 8 },
        { cx: 58, cy: 60, r: 8 },
        { cx: 42, cy: 60, r: 8 },
        { cx: 38, cy: 45, r: 8 },
      ];

      petals.forEach((petal, i) => {
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', petal.cx.toString());
        circle.setAttribute('cy', petal.cy.toString());
        circle.setAttribute('r', petal.r.toString());
        circle.setAttribute('fill', `rgba(255, 180, 200, 0.85)`);
        circle.setAttribute('class', `petal petal-${i}`);
        circle.style.opacity = '0';
        circle.style.transition = `opacity 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 0.07}s`;
        svg.appendChild(circle);
      });

      // Center
      const center = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      center.setAttribute('cx', '50');
      center.setAttribute('cy', '50');
      center.setAttribute('r', '4');
      center.setAttribute('fill', 'rgba(255, 200, 100, 0.9)');
      center.style.opacity = '0';
      center.style.transition = 'opacity 0.4s ease-in';
      svg.appendChild(center);

      // Stem
      const stem = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      stem.setAttribute('d', 'M 50 100 Q 48 80 50 60');
      stem.setAttribute('stroke', 'rgba(100, 150, 100, 0.6)');
      stem.setAttribute('stroke-width', '2');
      stem.setAttribute('fill', 'none');
      stem.style.opacity = '0';
      stem.style.transition = 'opacity 0.4s ease-in';
      svg.appendChild(stem);
    }

    return svg;
  };

  // Create sparkles around tap point
  const createSparkles = (x: number, y: number) => {
    if (!containerRef.current) return;

    const sparkleCount = 8;
    for (let i = 0; i < sparkleCount; i++) {
      const angle = (i / sparkleCount) * Math.PI * 2;
      const distance = 30 + Math.random() * 20;
      const sparkleX = x + Math.cos(angle) * distance;
      const sparkleY = y + Math.sin(angle) * distance;

      const id = `sparkle-${Date.now()}-${i}`;
      const sparkle = document.createElement('div');
      sparkle.id = id;
      sparkle.style.cssText = `
        position: absolute;
        left: ${sparkleX}px;
        top: ${sparkleY}px;
        width: 4px;
        height: 4px;
        background: radial-gradient(circle, rgba(255, 200, 200, 0.9), rgba(255, 200, 200, 0));
        border-radius: 50%;
        pointer-events: none;
        z-index: 15;
        box-shadow: 0 0 8px rgba(255, 200, 200, 0.6);
        animation: sparkleFlash 0.8s ease-out;
      `;

      containerRef.current.appendChild(sparkle);
      sparklesRef.current.set(id, { id, x: sparkleX, y: sparkleY });

      setTimeout(() => {
        sparkle.remove();
        sparklesRef.current.delete(id);
      }, 800);
    }
  };

  // Create spiral at tap position
  const createSpiral = (x: number, y: number) => {
    if (!containerRef.current) return;

    const id = `spiral-${Date.now()}-${Math.random()}`;
    const type = SPIRAL_TYPES[Math.floor(Math.random() * SPIRAL_TYPES.length)];
    const size = Math.random() * 30 + 50; // 50-80px
    const rotation = Math.random() * 360;

    const spiral: Spiral = {
      id,
      x,
      y,
      type,
      size,
      rotation,
      startTime: Date.now(),
    };

    // Create wrapper div
    const wrapper = document.createElement('div');
    wrapper.id = id;
    wrapper.style.cssText = `
      position: absolute;
      left: ${x}px;
      top: ${y}px;
      transform: translate(-50%, -50%) rotate(${rotation}deg);
      pointer-events: none;
      z-index: 8;
      animation: spiralSpin 2.5s linear;
    `;

    // Create SVG spiral
    const svg = createSpiralSVG(type, size);
    wrapper.appendChild(svg);
    containerRef.current.appendChild(wrapper);

    spiral.element = wrapper;
    spiralsRef.current.set(id, spiral);

    // Trigger spiral animation
    setTimeout(() => {
      const path = wrapper.querySelector('path') as SVGPathElement;
      if (path) {
        (path as unknown as HTMLElement).style.opacity = '1';
      }
    }, 50);

    // Remove spiral after duration
    setTimeout(() => {
      if (wrapper.parentNode) {
        wrapper.style.opacity = '0';
        wrapper.style.transition = 'opacity 0.6s ease-out';

        setTimeout(() => {
          wrapper.remove();
          spiralsRef.current.delete(id);
        }, 600);
      }
    }, SPIRAL_DURATION);
  };

  // Handle tap/click
  const handleTap = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;

    let clientX: number, clientY: number;

    if ('touches' in e) {
      clientX = (e as React.TouchEvent<HTMLDivElement>).touches[0].clientX;
      clientY = (e as React.TouchEvent<HTMLDivElement>).touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent<HTMLDivElement>).clientX;
      clientY = (e as React.MouseEvent<HTMLDivElement>).clientY;
    }

    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    // Create multiple effects on tap
    createFlower(x, y);
    createSpiral(x, y);
    createSparkles(x, y);

    // Haptic feedback if available
    if (navigator.vibrate) {
      navigator.vibrate([20, 10, 20]);
    }
  };

  // Create a flower at tap position
  const createFlower = (x: number, y: number) => {
    if (!containerRef.current) return;

    const id = `flower-${Date.now()}-${Math.random()}`;
    const type = FLOWER_TYPES[Math.floor(Math.random() * FLOWER_TYPES.length)];
    const size = Math.random() * 60 + 80; // 80-140px
    const rotation = Math.random() * 360;

    const flower: Flower = {
      id,
      x,
      y,
      type,
      size,
      rotation,
      startTime: Date.now(),
    };

    // Create wrapper div
    const wrapper = document.createElement('div');
    wrapper.id = id;
    wrapper.style.cssText = `
      position: absolute;
      left: ${x}px;
      top: ${y}px;
      transform: translate(-50%, -50%) rotate(${rotation}deg);
      pointer-events: none;
      z-index: 10;
    `;

    // Create SVG flower
    const svg = createFlowerSVG(type, size);
    wrapper.appendChild(svg);
    containerRef.current.appendChild(wrapper);

    flower.element = wrapper;
    flowersRef.current.set(id, flower);

    // Trigger bloom animation
    setTimeout(() => {
      const petals = wrapper.querySelectorAll('.petal');
      const stem = wrapper.querySelector('path[stroke]');

      petals.forEach((petal) => {
        (petal as HTMLElement).style.opacity = '1';
      });

      if (stem) {
        (stem as HTMLElement).style.opacity = '1';
      }
    }, 50);

    // Remove flower after duration
    setTimeout(() => {
      if (wrapper.parentNode) {
        wrapper.style.opacity = '0';
        wrapper.style.transition = 'opacity 0.8s ease-out';

        setTimeout(() => {
          wrapper.remove();
          flowersRef.current.delete(id);
        }, 800);
      }
    }, FLOWER_DURATION);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-screen h-screen overflow-hidden cursor-pointer touch-none"
      onClick={handleTap}
      onTouchStart={(e) => handleTap(e as any)}
    >
      {/* Gradient Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, #F5E6E0 0%, #E8D5F2 50%, #F5D5C8 100%)',
          animation: 'pulseGlow 4s ease-in-out infinite',
        }}
      />

      {/* Particles Container */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none" />

      {/* Landing Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none">
        <h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-light text-slate-800 mb-2 sm:mb-4 px-4"
          style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            animation: 'fadeInDown 0.8s ease-out',
            letterSpacing: '0.05em',
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
          }}
        >
          Hi Eeman ❤️
        </h1>
        <p
          className="text-sm sm:text-base md:text-lg lg:text-2xl font-serif text-slate-700 px-4 text-center"
          style={{
            fontFamily: '"Lora", Georgia, serif',
            animation: 'fadeInUp 0.8s ease-out 0.2s both',
            fontWeight: 300,
            letterSpacing: '0.02em',
          }}
        >
          Tap anywhere for a little magic
        </p>
      </div>

      {/* CSS Animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Lora:wght@300;400;500&display=swap');

        * {
          -webkit-user-select: none;
          -webkit-touch-callout: none;
          user-select: none;
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          90% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(100vh) translateX(100px);
            opacity: 0;
          }
        }

        @keyframes pulseGlow {
          0%, 100% {
            filter: brightness(1) saturate(1);
          }
          50% {
            filter: brightness(1.05) saturate(1.1);
          }
        }

        @keyframes spiralSpin {
          0% {
            transform: translate(-50%, -50%) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -50%) rotate(360deg);
            opacity: 1;
          }
        }

        @keyframes sparkleFlash {
          0% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.3);
          }
          100% {
            opacity: 0;
            transform: scale(0.5);
          }
        }

        @media (max-width: 640px) {
          body {
            font-size: 14px;
          }
        }
      `}</style>
    </div>
  );
}
