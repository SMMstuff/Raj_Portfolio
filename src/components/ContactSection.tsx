import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Phone,
  Linkedin,
  ArrowUpRight,
  Info,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [showLinkedinNote, setShowLinkedinNote] = useState(false);

  return (
    <section id="contact" className="relative py-20 lg:py-28">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="glass-card gradient-border rounded-3xl p-8 sm:p-12 space-y-8 text-center"
        >
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0284C7]">
              Get In Touch
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight text-slate-900">
              Have a Project in Mind?{' '}
              <span className="text-gradient">Let&apos;s Make It Perform.</span>
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Always open to connecting with marketing professionals, businesses, and
              opportunities to create meaningful results through performance marketing.
            </p>
          </div>

          {/* Direct Contact Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80 hover:border-[#397BFF]/45 hover:bg-white transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-[#2563EB]" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500">Email</p>
                <p className="text-sm font-semibold text-slate-900 truncate">
                  {CONTACT_INFO.email}
                </p>
              </div>
            </a>

            <a
              href={CONTACT_INFO.phoneHref}
              className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80 hover:border-[#8757FF]/45 hover:bg-white transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-[#7C3AED]" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Phone</p>
                <p className="text-sm font-semibold text-slate-900">{CONTACT_INFO.phone}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80">
              <div className="w-11 h-11 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-[#0891B2]" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Location</p>
                <p className="text-sm font-semibold text-slate-900">{CONTACT_INFO.location}</p>
              </div>
            </div>
          </div>

          {/* Direct CTA Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white bg-brand-gradient shadow-[0_10px_28px_-6px_rgba(37,99,235,0.48)] hover:scale-[1.02] transition-transform"
            >
              <Mail className="w-4 h-4" />
              <span>Let&apos;s Work Together</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setShowLinkedinNote((v) => !v)}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-800 bg-white border border-slate-200 hover:border-[#0A66C2]/55 transition-colors shadow-sm"
            >
              <Linkedin className="w-4 h-4 text-[#0A66C2]" />
              <span>LinkedIn (Placeholder)</span>
            </button>
          </div>

          {showLinkedinNote && (
            <div className="max-w-xl mx-auto flex items-start gap-2.5 p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-slate-700 text-left">
              <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
              <span>{CONTACT_INFO.linkedinPlaceholderNote}</span>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
