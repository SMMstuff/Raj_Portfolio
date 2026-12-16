import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Mail,
  MapPin,
  TrendingUp,
  Activity,
  Sparkles,
  Linkedin,
  Info,
} from 'lucide-react';
import { PlatformLogo } from './PlatformLogos';
import { CONTACT_INFO } from '../data/portfolioData';
import rajPortrait from '../assets/raj-gandhi.jpg';

export const HeroSection: React.FC = () => {
  const [showLinkedinNote, setShowLinkedinNote] = useState(false);

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-card border border-[#397BFF]/25"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2563EB] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#2563EB]" />
              </span>
              <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[#2563EB]">
                HELLO, I&apos;M RAJ GANDHI
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl xl:text-[56px] font-bold leading-[1.08] tracking-tight text-slate-900"
            >
              Turning Data Into{' '}
              <span className="text-gradient-blue-purple">Growth.</span>{' '}
              Turning Clicks Into{' '}
              <span className="text-gradient">Conversions.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl"
            >
              I&apos;m a Performance Marketing Specialist passionate about paid
              advertising, campaign optimization, marketing analytics, and
              building data-driven growth strategies.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <a
                href="#experience"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white bg-brand-gradient shadow-[0_10px_28px_-6px_rgba(57,123,255,0.5)] hover:shadow-[0_14px_32px_-6px_rgba(57,123,255,0.65)] hover:scale-[1.02] transition-all"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-slate-800 glass-card border border-slate-200 hover:border-[#397BFF]/50 hover:bg-white transition-all"
              >
                <span>Let&apos;s Connect</span>
              </a>
            </motion.div>

            {/* Status indicator + Socials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
                  Performance Marketing | Paid Media | Analytics
                </p>
                <p className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                  <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Vadodara, Gujarat, India</span>
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  aria-label="Email Raj Gandhi"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-card text-xs font-medium text-slate-700 hover:text-slate-950 hover:border-[#397BFF]/50 transition-all"
                >
                  <Mail className="w-4 h-4 text-[#2563EB]" />
                  <span>Email</span>
                </a>

                <button
                  type="button"
                  onClick={() => setShowLinkedinNote((v) => !v)}
                  aria-label="LinkedIn Profile Placeholder"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-card text-xs font-medium text-slate-700 hover:text-slate-950 hover:border-[#397BFF]/50 transition-all"
                >
                  <Linkedin className="w-4 h-4 text-[#0A66C2]" />
                  <span>LinkedIn</span>
                </button>
              </div>
            </motion.div>

            {showLinkedinNote && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-2.5 p-3 rounded-xl bg-white/95 border border-[#397BFF]/30 text-xs text-slate-600 shadow-sm"
              >
                <Info className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                <span>
                  LinkedIn profile link placeholder: add your verified LinkedIn URL in{' '}
                  <code className="text-slate-900 font-medium">src/data/portfolioData.ts</code> or
                  connect via{' '}
                  <a href={`mailto:${CONTACT_INFO.email}`} className="text-[#2563EB] underline">
                    {CONTACT_INFO.email}
                  </a>
                  .
                </span>
              </motion.div>
            )}
          </div>

          {/* RIGHT COLUMN — Creative Marketing Command Center */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative mx-auto max-w-[580px] min-h-[500px] sm:min-h-[540px] flex items-center justify-center px-2 sm:px-8"
            >
              {/* Ambient Pastel Glow Behind Portrait */}
              <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#397BFF]/20 via-[#8757FF]/15 to-[#35D6E8]/20 blur-3xl" />

              {/* Central Portrait Frame */}
              <div className="relative z-10 w-[260px] sm:w-[290px] h-[365px] sm:h-[400px] rounded-3xl glass-card gradient-border p-3.5 flex flex-col justify-between shadow-[0_20px_50px_-15px_rgba(37,99,235,0.22)]">
                <div className="flex items-center justify-between text-[11px] text-slate-500 px-1">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    Raj Gandhi
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-blue-50 border border-blue-200/70 text-[10px] font-semibold tracking-wider uppercase text-[#2563EB]">
                    Specialist
                  </span>
                </div>

                {/* Uploaded Portrait Photo */}
                <div className="relative flex-1 my-2.5 rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-100">
                  <img
                    src={rajPortrait}
                    alt="Raj Gandhi — Performance Marketing Specialist"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/65 via-slate-950/20 to-transparent flex items-end p-3">
                    <p className="text-[11px] font-medium text-white/95 tracking-wide">
                      Performance Marketing · Vadodara
                    </p>
                  </div>
                </div>

                {/* Mini Animated Growth Chart Inside Frame */}
                <div className="rounded-xl bg-slate-50/90 border border-slate-200/80 px-3 py-2">
                  <div className="flex items-center justify-between text-[10px] mb-1">
                    <span className="text-slate-600 font-medium">Campaign Momentum</span>
                    <span className="text-[#2563EB] font-semibold inline-flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> Growth
                    </span>
                  </div>
                  <svg viewBox="0 0 220 40" className="w-full h-8 overflow-visible">
                    <defs>
                      <linearGradient id="heroLineGrad" x1="0" y1="0" x2="220" y2="0" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#0891B2" />
                        <stop offset="0.5" stopColor="#2563EB" />
                        <stop offset="1" stopColor="#7C3AED" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M 4 34 C 36 31, 52 22, 80 24 C 108 26, 126 13, 156 15 C 180 16, 198 6, 216 4"
                      fill="none"
                      stroke="url(#heroLineGrad)"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeDasharray={260}
                      initial={{ strokeDashoffset: 260 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{ duration: 1.6, delay: 0.4, ease: 'easeOut' }}
                    />
                  </svg>
                </div>
              </div>

              {/* Floating Meta Ads Card (Top Left) */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex flex-col gap-1.5 w-44 p-3 rounded-2xl glass-card border border-[#397BFF]/25 shadow-[0_14px_30px_-10px_rgba(37,99,235,0.2)] absolute top-2 -left-2 lg:-left-6 z-20"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <PlatformLogo id="meta" className="w-6 h-6" />
                    <span className="text-xs font-semibold text-slate-900">Meta Ads</span>
                  </div>
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-blue-50 text-[#2563EB]">
                    Active
                  </span>
                </div>
                <div className="text-[11px] text-slate-600">
                  Lead Gen · Sales · Retargeting
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-slate-200/80 text-[11px]">
                  <span className="text-slate-500">CPL Impact</span>
                  <span className="font-semibold text-emerald-600">-20% CPL</span>
                </div>
              </motion.div>

              {/* Floating Google Ads Widget (Bottom Right) */}
              <motion.div
                animate={{ y: [0, 9, 0] }}
                transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="hidden sm:flex flex-col gap-2 w-44 p-3 rounded-2xl glass-card border border-[#8757FF]/25 shadow-[0_14px_30px_-10px_rgba(124,58,237,0.18)] absolute bottom-4 -right-2 lg:-right-6 z-20"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <PlatformLogo id="google-ads" className="w-6 h-6" />
                    <span className="text-xs font-semibold text-slate-900">Google Ads</span>
                  </div>
                  <Activity className="w-3.5 h-3.5 text-[#0284C7]" />
                </div>
                <p className="text-[11px] text-slate-600">
                  Search &amp; Display Acquisition
                </p>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 flex-1 rounded-full bg-[#2563EB]/85" />
                  <span className="h-1.5 w-8 rounded-full bg-[#7C3AED]/85" />
                  <span className="h-1.5 w-5 rounded-full bg-[#0891B2]/85" />
                </div>
              </motion.div>

              {/* Floating Apple Ads 3D Badge (Top Right) */}
              <motion.div
                animate={{ y: [0, -7, 0], rotate: [0, 2, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                className="flex items-center gap-2.5 px-3 py-2 rounded-2xl glass-card border border-slate-200/90 shadow-[0_12px_28px_-10px_rgba(15,23,42,0.14)] absolute -top-4 right-1 sm:top-6 sm:-right-2 lg:-right-5 z-20"
              >
                <div className="p-0.5 rounded-xl bg-slate-100">
                  <PlatformLogo id="apple-ads" className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-900">Apple Ads</p>
                  <p className="text-[10px] font-medium text-[#0284C7]">3,000 App Installs</p>
                </div>
              </motion.div>

              {/* Floating LinkedIn Ads Badge (Mid Left) */}
              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-2xl glass-card border border-slate-200/90 absolute bottom-24 sm:-left-2 lg:-left-5 z-20"
              >
                <PlatformLogo id="linkedin-ads" className="w-6 h-6" />
                <div>
                  <p className="text-[11px] font-semibold text-slate-900">LinkedIn Ads</p>
                  <p className="text-[10px] text-slate-500">Platform Skill</p>
                </div>
              </motion.div>

              {/* Floating AI Tool Icons: ChatGPT & Claude */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
                className="flex items-center gap-2 px-3 py-2 rounded-full glass-card border border-[#0891B2]/30 shadow-[0_12px_28px_-10px_rgba(8,145,178,0.2)] absolute -bottom-2 left-1/2 -translate-x-1/2 sm:left-12 sm:translate-x-0 z-20"
              >
                <PlatformLogo id="chatgpt" className="w-6 h-6" />
                <PlatformLogo id="claude" className="w-6 h-6" />
                <span className="text-[11px] font-semibold text-slate-800 inline-flex items-center gap-1 pr-1 whitespace-nowrap">
                  <Sparkles className="w-3 h-3 text-[#0284C7]" />
                  AI Workflow
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
