import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { ProfileVisual } from '../components/ProfileVisual';

export const HeroSection = ({ onOpenResume }) => {
  const { portfolio } = usePortfolio();
  const profile = portfolio?.profile || {};

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const headerOffset = window.innerWidth >= 768 ? 108 : 74;
    window.scrollTo({
      top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerOffset),
      behavior: 'smooth',
    });
  };

  const headingText = profile.heroHeading || 'Building Digital Experiences That Drive Results.';
  const headingParts = headingText.includes('Drive Results')
    ? {
        lead: headingText.split('Drive Results')[0],
        accent: `Drive Results${headingText.split('Drive Results')[1] || ''}`,
      }
    : { lead: headingText, accent: '' };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#050e1a] via-[#071d33] to-[#0a1b2e] text-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Architectural grid + ambient glow matching reference hero */}
      <div className="absolute inset-0 hero-grid-pattern opacity-70 pointer-events-none" />
      <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-sky-500/15 blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-24 right-1/5 w-80 h-80 rounded-full bg-emerald-500/15 blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-xs font-bold tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>{profile.fullName || 'Bairedla Pavan Kumar'}</span>
              <span className="text-emerald-500/60">•</span>
              <span className="text-sky-300">Open for Freelance</span>
            </div>

            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-sky-400 flex items-center gap-2">
                <Sparkles size={14} />
                {profile.heroSubtitle || 'Freelance Full-Stack Developer | MERN Stack Developer'}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.3rem] font-extrabold text-white tracking-tight leading-[1.12]">
                {headingParts.lead}
                {headingParts.accent && (
                  <span className="gradient-text-hero">{headingParts.accent}</span>
                )}
              </h1>
            </div>

            <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {profile.heroIntro}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="btn btn-primary cursor-pointer"
              >
                View My Work
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="btn btn-success cursor-pointer"
              >
                <MessageSquare size={16} />
                Let&apos;s Discuss Your Project
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="btn btn-outline-light cursor-pointer"
              >
                <Download size={16} />
                Download Resume
              </button>
            </div>

            {/* Social Links & Quick Trust Indicators */}
            <div className="pt-3 flex flex-wrap items-center gap-4 border-t border-white/10">
              <div className="flex items-center gap-2.5">
                <a
                  href={profile.githubUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-200 hover:text-white transition-all"
                >
                  <Github size={15} className="text-sky-400" />
                  GitHub
                </a>
                <a
                  href={profile.linkedinUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-200 hover:text-white transition-all"
                >
                  <Linkedin size={15} className="text-sky-400" />
                  LinkedIn
                </a>
              </div>

              <div className="hidden sm:flex items-center gap-4 text-xs text-slate-400 pl-2 border-l border-white/15">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-emerald-400" />
                  5,000+ Users Served
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-emerald-400" />
                  B.Tech IT (8.08 CGPA)
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Elevated Profile Showcase Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl border border-white/15 bg-slate-900/75 backdrop-blur-xl p-4 sm:p-5 shadow-2xl">
              <div className="aspect-[4/3] sm:aspect-[5/4] w-full rounded-2xl overflow-hidden mb-4">
                <ProfileVisual
                  imageUrl={profile.profileImageUrl}
                  name={profile.fullName}
                  location={profile.location}
                  variant="hero"
                />
              </div>

              {/* 2x2 Credibility Highlights Grid */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <p className="font-heading text-lg sm:text-xl font-extrabold text-white">5,000+</p>
                  <p className="text-[11px] text-slate-400 font-medium">Users Served in Production</p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <p className="font-heading text-lg sm:text-xl font-extrabold text-emerald-400">
                    8.08 CGPA
                  </p>
                  <p className="text-[11px] text-slate-400 font-medium">B.Tech Information Tech</p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <p className="font-heading text-sm sm:text-base font-bold text-sky-300">
                    MERN Stack
                  </p>
                  <p className="text-[11px] text-slate-400 font-medium">React • Node • MongoDB</p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <p className="font-heading text-sm sm:text-base font-bold text-amber-300">
                    OCI 2025
                  </p>
                  <p className="text-[11px] text-slate-400 font-medium">Generative AI Certified</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
