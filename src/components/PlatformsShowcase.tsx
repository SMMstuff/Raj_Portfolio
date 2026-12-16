import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PLATFORMS_SHOWCASE } from '../data/portfolioData';
import { PlatformLogo } from './PlatformLogos';

export const PlatformsShowcase: React.FC = () => {
  const [activePlatform, setActivePlatform] = useState<string | null>(null);

  return (
    <section className="relative py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto space-y-3"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0284C7]">
            Advertising &amp; Martech Ecosystem
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-slate-900">
            Platforms I <span className="text-gradient">Work With</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Hover or tap any platform card to view how it fits into my performance marketing,
            analytics, CRM, and AI workflow.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PLATFORMS_SHOWCASE.map((platform, idx) => {
            const isExpanded = activePlatform === platform.id;
            return (
              <motion.div
                key={platform.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={{ scale: 1.03, y: -4 }}
                onMouseEnter={() => setActivePlatform(platform.id)}
                onMouseLeave={() => setActivePlatform(null)}
                onClick={() =>
                  setActivePlatform((prev) => (prev === platform.id ? null : platform.id))
                }
                className="group relative glass-card rounded-2xl p-6 cursor-pointer overflow-hidden transition-all duration-300 hover:border-[#397BFF]/45"
                style={{
                  boxShadow: isExpanded
                    ? `0 18px 38px -14px ${platform.accentColor}38`
                    : undefined,
                }}
              >
                {/* Subtle Hover Tint */}
                <div
                  className="absolute -top-16 -right-16 w-40 h-40 rounded-full opacity-0 group-hover:opacity-15 transition-opacity duration-300 blur-2xl pointer-events-none"
                  style={{ backgroundColor: platform.accentColor }}
                />

                <div className="relative z-10 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0 group-hover:border-slate-300 transition-colors shadow-sm">
                    <PlatformLogo id={platform.id} className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0284C7]">
                      {platform.category}
                    </span>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {platform.name}
                    </h3>
                  </div>
                </div>

                {/* Revealed Description */}
                <div
                  className={`relative z-10 transition-all duration-300 overflow-hidden ${
                    isExpanded
                      ? 'max-h-40 opacity-100 mt-4 pt-4 border-t border-slate-200'
                      : 'max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100 group-hover:mt-4 group-hover:pt-4 group-hover:border-t group-hover:border-slate-200'
                  }`}
                >
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {platform.description}
                  </p>
                </div>

                <div className="mt-3 text-[11px] text-slate-400 group-hover:hidden">
                  {isExpanded ? '' : 'Hover for details'}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
