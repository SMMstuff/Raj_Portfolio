import React from 'react';
import { motion } from 'framer-motion';

const PARTICLES = [
  { id: 1, top: '12%', left: '8%', size: 5, duration: 7, delay: 0, color: '#397BFF' },
  { id: 2, top: '24%', left: '82%', size: 6, duration: 9, delay: 1.2, color: '#8757FF' },
  { id: 3, top: '42%', left: '16%', size: 4, duration: 8, delay: 0.6, color: '#0891B2' },
  { id: 4, top: '58%', left: '91%', size: 5, duration: 10, delay: 2, color: '#397BFF' },
  { id: 5, top: '74%', left: '12%', size: 6, duration: 11, delay: 1.5, color: '#8757FF' },
  { id: 6, top: '85%', left: '72%', size: 4, duration: 7.5, delay: 0.4, color: '#0891B2' },
  { id: 7, top: '18%', left: '46%', size: 4, duration: 9.5, delay: 2.3, color: '#0891B2' },
  { id: 8, top: '65%', left: '48%', size: 5, duration: 8.5, delay: 1.1, color: '#397BFF' },
];

export const BackgroundEffects: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-80" />

      {/* Soft pastel ambient glows */}
      <div className="absolute -top-48 -left-32 w-[580px] h-[580px] rounded-full bg-[#397BFF]/12 blur-[140px]" />
      <div className="absolute top-[18%] -right-40 w-[540px] h-[540px] rounded-full bg-[#8757FF]/10 blur-[150px]" />
      <div className="absolute bottom-[10%] left-[20%] w-[460px] h-[460px] rounded-full bg-[#35D6E8]/12 blur-[140px]" />

      {/* Subtle floating data particles */}
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full opacity-35"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          animate={{
            y: [0, -18, 0],
            opacity: [0.2, 0.55, 0.2],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};
