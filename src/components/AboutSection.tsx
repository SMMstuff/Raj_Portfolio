import React from 'react';
import { motion } from 'framer-motion';
import { Megaphone, SlidersHorizontal, BarChart3, Bot } from 'lucide-react';

const EXPERTISE_CARDS = [
  {
    title: 'Paid Advertising',
    description:
      'Structuring full-funnel Meta Ads, Google Ads Search & Display, and Apple Search Ads campaigns built for qualified acquisition.',
    icon: Megaphone,
    accent: 'from-blue-50 to-blue-100/50 border-blue-200 text-[#2563EB]',
  },
  {
    title: 'Campaign Optimization',
    description:
      'Continuous testing across audiences, creatives, bids, and placements to sharpen lead quality and lower Cost Per Lead.',
    icon: SlidersHorizontal,
    accent: 'from-purple-50 to-purple-100/50 border-purple-200 text-[#7C3AED]',
  },
  {
    title: 'Marketing Analytics',
    description:
      'GA4 event tracking, KPI monitoring, and clear daily, weekly, and monthly reporting that turns numbers into next actions.',
    icon: BarChart3,
    accent: 'from-cyan-50 to-cyan-100/50 border-cyan-200 text-[#0891B2]',
  },
  {
    title: 'AI-Powered Marketing',
    description:
      'Using ChatGPT and Claude alongside CRM automation to accelerate research, creative ideation, and campaign documentation.',
    icon: Bot,
    accent: 'from-indigo-50 to-purple-50 border-indigo-200 text-[#4F46E5]',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0284C7]">
              About Me
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight text-slate-900">
              More Than Ads. I Build{' '}
              <span className="text-gradient-blue-purple">Performance-Driven</span>{' '}
              Strategies.
            </h2>

            <div className="space-y-4 text-slate-600 text-base leading-relaxed">
              <p>
                I&apos;m Raj Gandhi, a Performance Marketing Specialist with experience in
                paid advertising, digital campaign management, and performance optimization.
              </p>
              <p>
                My professional journey started with freelancing in Dubai, where I worked
                with local businesses, including gyms and restaurants. I then moved into
                agency-side client management, handling international accounts and
                advertising budgets.
              </p>
              <p>
                Currently, I work at Techmero Solution, managing paid advertising and app
                marketing initiatives for in-house products, including HappyRewards.
              </p>
              <p className="text-slate-900 font-medium">
                My approach combines data analysis, creative thinking, audience research,
                and continuous campaign optimization to achieve measurable business results.
              </p>
            </div>
          </motion.div>

          {/* 4 Expertise Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {EXPERTISE_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                  className="glass-card glass-card-hover rounded-2xl p-6 space-y-4"
                >
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br border flex items-center justify-center ${card.accent}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {card.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
