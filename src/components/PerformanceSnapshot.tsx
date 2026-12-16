import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Sparkles, Layers } from 'lucide-react';
import {
  PREVIOUS_EXPERIENCE_STATS,
  CURRENT_ROLE_STATS,
  StatCardItem,
} from '../data/portfolioData';

interface CounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
}

const AnimatedCounter: React.FC<CounterProps> = ({ target, prefix = '', suffix = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1200;
    const startTime = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  );
};

const accentStyles: Record<StatCardItem['accent'], { stroke: string; badge: string; glow: string }> = {
  blue: {
    stroke: '#2563EB',
    badge: 'bg-blue-50 text-[#2563EB] border-blue-200',
    glow: 'hover:border-[#397BFF]/50',
  },
  purple: {
    stroke: '#7C3AED',
    badge: 'bg-purple-50 text-[#7C3AED] border-purple-200',
    glow: 'hover:border-[#8757FF]/50',
  },
  cyan: {
    stroke: '#0891B2',
    badge: 'bg-cyan-50 text-[#0891B2] border-cyan-200',
    glow: 'hover:border-[#0891B2]/50',
  },
};

const StatCard: React.FC<{ item: StatCardItem; index: number }> = ({ item, index }) => {
  const style = accentStyles[item.accent];
  const points = item.sparkline
    .map((val, idx) => {
      const x = (idx / (item.sparkline.length - 1)) * 120;
      const y = 34 - (val / 100) * 28;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className={`glass-card glass-card-hover ${style.glow} rounded-2xl p-5 flex flex-col justify-between gap-4`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${style.badge}`}>
          {item.period}
        </span>
      </div>

      <div>
        <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
          <AnimatedCounter target={item.value} prefix={item.prefix} suffix={item.suffix} />
        </div>
        <h3 className="mt-1.5 text-sm font-semibold text-slate-900 leading-snug">
          {item.label}
        </h3>
        <p className="mt-1 text-xs text-slate-600">{item.context}</p>
      </div>

      {/* Subtle sparkline curve */}
      <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">
          Illustrative Trend
        </span>
        <svg viewBox="0 0 120 36" className="w-24 h-7 overflow-visible" aria-hidden="true">
          <polyline
            fill="none"
            stroke={style.stroke}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={points}
          />
        </svg>
      </div>
    </motion.div>
  );
};

export const PerformanceSnapshot: React.FC = () => {
  return (
    <section id="achievements" className="relative py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0284C7]">
              <Layers className="w-3.5 h-3.5" />
              Performance Snapshot
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900">
              Measured Impact Across <span className="text-gradient">Career Milestones</span>
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Metrics are grouped strictly by employment period and reflect reported responsibilities
            and outcomes without combining results across separate clients.
          </p>
        </motion.div>

        {/* Group 1: Agency & ASO Scope */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
            <Briefcase className="w-4 h-4 text-[#2563EB]" />
            <span>Agency Portfolio &amp; ASO Experience</span>
            <span className="text-xs font-normal text-slate-500">
              (Rajarshi Solutions &amp; ASO Scope)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PREVIOUS_EXPERIENCE_STATS.map((item, idx) => (
              <StatCard key={item.id} item={item} index={idx} />
            ))}
          </div>
        </div>

        {/* Group 2: Separate Current-Role Highlight */}
        <div className="p-6 sm:p-8 rounded-3xl glass-card gradient-border space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-cyan-50 border border-cyan-200">
                <Sparkles className="w-4 h-4 text-[#0891B2]" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Current Role Highlight — Techmero Solution
                </h3>
                <p className="text-xs text-slate-600">
                  Performance Marketing Specialist · October 2026 – Present (In-house products including HappyRewards)
                </p>
              </div>
            </div>
            <span className="self-start sm:self-auto px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              Current Employment Period
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CURRENT_ROLE_STATS.map((item, idx) => (
              <StatCard key={item.id} item={item} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
