import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Check } from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/portfolioData';
import { PlatformLogo } from './PlatformLogos';

const accentRingMap: Record<SkillCategory['accent'], string> = {
  blue: '#2563EB',
  purple: '#7C3AED',
  cyan: '#0891B2',
};

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* Section Header + Category Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0284C7]">
              Capabilities &amp; Stack
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-slate-900">
              Skills &amp; <span className="text-gradient">Expertise</span>
            </h2>
            <p className="mt-3 text-slate-600 text-base max-w-2xl">
              Organized by operational discipline—covering paid acquisition, attribution,
              app store growth, CRM automation, and AI-enabled workflows.
            </p>
          </motion.div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === 'all'
                  ? 'bg-brand-gradient text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.45)]'
                  : 'glass-card text-slate-600 hover:text-slate-950'
              }`}
            >
              All Categories
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-brand-gradient text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.45)]'
                    : 'glass-card text-slate-600 hover:text-slate-950'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category, idx) => {
            const ringColor = accentRingMap[category.accent];
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between gap-6"
              >
                {/* Category Header with Circular Indicator */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
                      {category.focusLabel}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-slate-900">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">{category.subtitle}</p>
                  </div>

                  {/* Circular Skill Category Ring */}
                  <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
                    <svg viewBox="0 0 48 48" className="w-12 h-12 -rotate-90">
                      <circle
                        cx="24"
                        cy="24"
                        r="19"
                        fill="none"
                        stroke="rgba(15,23,42,0.08)"
                        strokeWidth="3.5"
                      />
                      <motion.circle
                        cx="24"
                        cy="24"
                        r="19"
                        fill="none"
                        stroke={ringColor}
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeDasharray="119.4"
                        initial={{ strokeDashoffset: 119.4 }}
                        whileInView={{ strokeDashoffset: 24 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.15 }}
                      />
                    </svg>
                    <span className="absolute font-display text-xs font-bold text-slate-900">
                      {category.skills.length}
                    </span>
                  </div>
                </div>

                {/* Animated Accent Bar */}
                <div className="h-1 w-full rounded-full bg-slate-200/80 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${ringColor}, rgba(124,58,237,0.45))`,
                    }}
                  />
                </div>

                {/* Skills List */}
                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group/item flex items-start gap-3 p-3 rounded-2xl bg-slate-50/90 border border-slate-200/80 hover:border-[#397BFF]/45 hover:bg-white transition-colors"
                    >
                      <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-sm">
                        {skill.logo ? (
                          <PlatformLogo id={skill.logo} className="w-5 h-5" />
                        ) : (
                          <Layers className="w-4 h-4 text-[#0284C7]" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-sm font-semibold text-slate-900 group-hover/item:text-[#2563EB] transition-colors">
                            {skill.name}
                          </h4>
                          <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0 opacity-75" />
                        </div>
                        <p className="mt-0.5 text-xs text-slate-600 leading-snug">
                          {skill.descriptor}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
