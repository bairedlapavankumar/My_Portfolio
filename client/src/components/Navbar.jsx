import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useScrollSpy } from '../hooks/useScrollSpy';

const NAV_LINKS = [
  { id: 'home', label: 'Overview' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar = ({ onOpenResume }) => {
  const { portfolio } = usePortfolio();
  const profile = portfolio?.profile || {};
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeId = useScrollSpy(
    NAV_LINKS.map((l) => l.id),
    150
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    const headerOffset = window.innerWidth >= 768 ? 108 : 74;
    const targetY = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200/80 transition-all duration-300 ${
        scrolled ? 'shadow-md shadow-slate-900/5 bg-white/98' : 'shadow-xs'
      }`}
    >
      {/* Top Announcement Bar matching reference design */}
      <div className="bg-gradient-to-r from-slate-950 via-[#071d33] to-slate-950 text-slate-300 text-xs py-2 px-4 border-b border-slate-800/80 hidden md:block">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 text-emerald-400 font-semibold tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              {profile.availabilityBadge || 'Available for Freelance & Full-Stack Projects'}
            </span>
            <span className="text-slate-700">|</span>
            <span className="text-slate-300 flex items-center gap-1.5 font-medium">
              <ShieldCheck size={13} className="text-sky-400 shrink-0" />
              {profile.complianceBadge || 'MERN Stack Architecture • Hyderabad, India'}
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={`tel:${(profile.phone || '+918247792305').replace(/\s+/g, '')}`}
              className="flex items-center gap-1.5 text-slate-200 hover:text-white font-semibold transition-colors"
            >
              <Phone size={12} className="text-sky-400" />
              <span>{profile.phone || '+91 8247792305'}</span>
            </a>
            <a
              href={`mailto:${profile.email || 'pav63874@gmail.com'}`}
              className="flex items-center gap-1.5 text-slate-200 hover:text-white font-medium transition-colors"
            >
              <Mail size={12} className="text-sky-400" />
              <span>{profile.email || 'pav63874@gmail.com'}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[68px] flex items-center justify-between gap-4">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="flex items-center gap-3 group shrink-0"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0f4c81] to-[#0284c7] flex items-center justify-center text-white font-heading font-extrabold text-sm shadow-md shadow-sky-900/20 group-hover:scale-105 transition-transform">
            PK
          </div>
          <div>
            <span className="block font-heading text-sm sm:text-base font-extrabold text-slate-900 tracking-tight leading-tight">
              {profile.fullName || 'Bairedla Pavan Kumar'}
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-sky-700">
              {profile.brandSubtitle || 'Freelance Full-Stack Developer'}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className={`px-3 py-2 rounded-lg text-[13px] font-semibold transition-all ${
                  isActive
                    ? 'text-sky-700 bg-sky-50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Right CTAs */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-sky-700 border border-slate-200 hover:border-sky-300 bg-white transition-all cursor-pointer"
          >
            Resume
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('contact');
            }}
            className="btn btn-primary !py-2 !px-4 !text-xs !rounded-xl"
          >
            Hire Me
            <ArrowRight size={14} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 shadow-xl">
          <nav className="grid grid-cols-2 gap-1.5 mb-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className={`px-3 py-2.5 rounded-xl text-sm font-semibold ${
                  activeId === link.id
                    ? 'bg-sky-50 text-sky-700 border border-sky-200'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="space-y-2.5 pt-3 border-t border-slate-200">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <MapPin size={14} className="text-sky-600 shrink-0" />
              <span>{profile.location || 'Hyderabad, Telangana, India'}</span>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="flex-1 py-2.5 rounded-xl border border-slate-300 text-slate-800 text-xs font-bold"
              >
                View Resume
              </button>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="flex-1 btn btn-primary !py-2.5 !text-xs justify-center"
              >
                Let&apos;s Talk
              </a>
            </div>
            <div className="flex items-center justify-center gap-4 pt-1 text-slate-500">
              <a
                href={profile.githubUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold hover:text-slate-900"
              >
                <Github size={14} /> GitHub
              </a>
              <a
                href={profile.linkedinUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold hover:text-sky-700"
              >
                <Linkedin size={14} /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
