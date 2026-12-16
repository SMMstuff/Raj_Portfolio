import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Workflow, ArrowRight, CheckCircle2, Cpu } from 'lucide-react';
import { PlatformLogo } from './PlatformLogos';

const CHATGPT_USE_CASES = [
  'Marketing research & audience angle discovery',
  'Content ideation & ad hook variations',
  'Campaign brainstorming across funnel stages',
  'Daily marketing workflow assistance',
];

const CLAUDE_USE_CASES = [
  'Deep research assistance & synthesis',
  'Content structuring & messaging frameworks',
  'Data interpretation support for campaign logs',
  'Marketing documentation & reporting clarity',
];

const CRM_STEPS = [
  { step: '01', title: 'Paid Ad Click', detail: 'Meta, Google, or Apple Ads' },
  { step: '02', title: 'Lead Capture', detail: 'Lead Forms & landing funnels' },
  { step: '03', title: 'GoHighLevel CRM', detail: 'Automated pipeline sync' },
  { step: '04', title: 'Lead Management', detail: 'Follow-ups & quality tracking' },
];

export const AiMarketingSection: React.FC = () => {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0284C7]">
            <Cpu className="w-3.5 h-3.5" />
            AI &amp; Automation Stack
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-slate-900">
            Combining Marketing Strategy{' '}
            <span className="text-gradient-blue-purple">With AI.</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base leading-relaxed">
            Modern performance marketing pairs platform expertise with AI-assisted research
            and CRM automation—speeding up creative iteration while keeping human strategy
            in control.
          </p>
        </motion.div>

        {/* Floating AI Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* ChatGPT Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -5 }}
            className="glass-card glass-card-hover rounded-3xl p-7 space-y-5 border-emerald-200/80"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                  <PlatformLogo id="chatgpt" className="w-8 h-8" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    Ideation &amp; Research
                  </span>
                  <h3 className="font-display text-2xl font-bold text-slate-900">ChatGPT</h3>
                </div>
              </div>
              <Sparkles className="w-5 h-5 text-emerald-600" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {CHATGPT_USE_CASES.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50/90 border border-slate-200/80"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-800">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Claude Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -5 }}
            className="glass-card glass-card-hover rounded-3xl p-7 space-y-5 border-orange-200/80"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center">
                  <PlatformLogo id="claude" className="w-8 h-8" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#C25937]">
                    Structure &amp; Analysis
                  </span>
                  <h3 className="font-display text-2xl font-bold text-slate-900">Claude</h3>
                </div>
              </div>
              <Sparkles className="w-5 h-5 text-[#D97757]" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {CLAUDE_USE_CASES.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50/90 border border-slate-200/80"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#D97757] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-800">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* CRM & GoHighLevel Workflow Integration */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="glass-card gradient-border rounded-3xl p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center">
                <PlatformLogo id="gohighlevel" className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  CRM Integration &amp; GoHighLevel Workflows
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Connecting ad acquisition directly into structured lead pipelines and
                  automated follow-ups.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7]">
              <Workflow className="w-4 h-4" />
              Lead Lifecycle Automation
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CRM_STEPS.map((node, i) => (
              <div
                key={node.step}
                className="relative rounded-2xl bg-slate-50/90 border border-slate-200/80 p-4 flex items-center justify-between gap-3"
              >
                <div>
                  <span className="text-[11px] font-bold text-[#0284C7]">{node.step}</span>
                  <h4 className="font-display text-base font-bold text-slate-900 mt-0.5">
                    {node.title}
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5">{node.detail}</p>
                </div>
                {i < CRM_STEPS.length - 1 && (
                  <ArrowRight className="hidden lg:block w-4 h-4 text-[#2563EB] shrink-0" />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
