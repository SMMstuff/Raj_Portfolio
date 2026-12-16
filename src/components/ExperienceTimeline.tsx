import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, CheckCircle2, Award } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(EXPERIENCES[2].id);

  return (
    <section id="experience" className="relative py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-14"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0284C7]">
            Career Trajectory
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-slate-900">
            My Professional <span className="text-gradient">Journey</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            From international freelancing in Dubai to multi-country agency accounts and
            in-house performance marketing &amp; ASO leadership.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-10">
          {/* Glowing vertical rail */}
          <div
            className="absolute left-[11px] sm:left-[19px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#2563EB] via-[#7C3AED] to-[#0891B2]/40"
            aria-hidden="true"
          />

          {EXPERIENCES.map((exp, idx) => {
            const isActive = activeId === exp.id;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onClick={() => setActiveId(exp.id)}
                className="relative cursor-pointer group"
              >
                {/* Glowing node indicator */}
                <span
                  className={`absolute -left-6 sm:-left-10 top-6 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isActive
                      ? 'bg-brand-gradient shadow-[0_0_20px_rgba(37,99,235,0.45)] scale-110'
                      : 'bg-white border-2 border-[#397BFF]/60 group-hover:border-[#0891B2]'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isActive ? 'bg-white' : 'bg-[#2563EB]'
                    }`}
                  />
                </span>

                {/* Card */}
                <div
                  className={`glass-card rounded-3xl p-6 sm:p-8 transition-all duration-300 ${
                    isActive
                      ? 'gradient-border shadow-[0_18px_45px_-15px_rgba(37,99,235,0.18)] bg-white'
                      : 'hover:border-[#397BFF]/35'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200/80">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-2">
                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0284C7]">
                          Experience {exp.number}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#2563EB] border border-blue-200">
                          <Award className="w-3.5 h-3.5" />
                          {exp.highlight}
                        </span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                        {exp.role} <span className="text-slate-400 font-normal">–</span>{' '}
                        <span className="text-gradient-blue-purple">{exp.company}</span>
                      </h3>
                    </div>

                    <div className="flex flex-wrap lg:flex-col lg:items-end gap-2 text-xs sm:text-sm text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#2563EB]" />
                        {exp.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900">
                        <Calendar className="w-4 h-4 text-[#7C3AED]" />
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {exp.summary}
                  </p>

                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
                    {exp.achievements.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-slate-800"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0891B2] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 border border-slate-200 text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
