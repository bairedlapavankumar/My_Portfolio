import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Linkedin, Lock, Mail, MapPin, Phone } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const Footer = () => {
  const { portfolio } = usePortfolio();
  const profile = portfolio?.profile || {};
  const services = portfolio?.services || [];
  const year = new Date().getFullYear();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 100;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-14 pb-8 mt-auto border-t border-slate-800 relative selection:bg-sky-500 selection:text-white">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-sky-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-slate-800/80">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-3.5 px-4 py-2.5 rounded-2xl bg-white shadow-xl border border-slate-100">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#0f4c81] to-[#0284c7] flex items-center justify-center text-white font-heading font-extrabold text-sm shrink-0">
                PK
              </div>
              <div className="pr-2">
                <span className="block text-sm sm:text-base font-extrabold text-slate-900 font-heading leading-tight">
                  {profile.fullName || 'Bairedla Pavan Kumar'}
                </span>
                <span className="block text-[10px] font-extrabold tracking-[0.18em] uppercase text-sky-700 mt-0.5">
                  {profile.brandSubtitle || 'Freelance Full-Stack Developer'}
                </span>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Open for Freelance Projects
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Freelance Full-Stack Web Developer building scalable MERN applications, business websites,
              and high-converting digital products from Hyderabad, India.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={profile.githubUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github size={15} />
                GitHub
              </a>
              <a
                href={profile.linkedinUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-sky-900/60 text-slate-200 hover:text-sky-300 text-xs font-semibold border border-slate-700 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={15} />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">Navigation</h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {[
                { id: 'home', label: 'Overview' },
                { id: 'about', label: 'About Me' },
                { id: 'skills', label: 'Tech Stack' },
                { id: 'projects', label: 'Projects' },
                { id: 'experience', label: 'Experience' },
                { id: 'credentials', label: 'Certifications' },
                { id: 'feedback', label: 'Feedback' },
                { id: 'contact', label: 'Contact' },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.id);
                    }}
                    className="text-slate-400 hover:text-sky-400 transition-colors inline-flex items-center gap-1"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">Services</h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {services.slice(0, 6).map((svc) => (
                <li key={svc._id || svc.title}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('services');
                    }}
                    className="text-slate-400 hover:text-sky-400 transition-colors inline-flex items-center gap-1"
                  >
                    {svc.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
              Direct Contact
            </h3>
            <div className="space-y-2.5 text-xs sm:text-sm">
              <a
                href={`mailto:${profile.email || 'pav63874@gmail.com'}`}
                className="flex items-start gap-2.5 text-slate-300 hover:text-sky-400 transition-colors"
              >
                <Mail size={15} className="text-sky-400 shrink-0 mt-0.5" />
                <span className="break-all">{profile.email || 'pav63874@gmail.com'}</span>
              </a>
              <a
                href={`tel:${(profile.phone || '+918247792305').replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-sky-400 transition-colors"
              >
                <Phone size={15} className="text-sky-400 shrink-0" />
                <span>{profile.phone || '+91 8247792305'}</span>
              </a>
              <p className="flex items-start gap-2.5 text-slate-400">
                <MapPin size={15} className="text-sky-400 shrink-0 mt-0.5" />
                <span>{profile.location || 'Hyderabad, Telangana, India'}</span>
              </p>
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('contact');
              }}
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300"
            >
              Start a Project Inquiry
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {year} {profile.copyrightText || 'Bairedla Pavan Kumar. All rights reserved.'}
          </p>
          <div className="flex items-center gap-4">
            <span>Built with MERN Stack</span>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
            >
              <Lock size={12} />
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
