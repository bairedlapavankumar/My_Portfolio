import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Download,
  GraduationCap,
  UserCheck,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SectionHeader } from '../components/SectionHeader';
import { ProfileVisual } from '../components/ProfileVisual';

export const AboutSection = ({ onOpenResume }) => {
  const { portfolio } = usePortfolio();
  const profile = portfolio?.profile || {};

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (!el) return;
    const offset = window.innerWidth >= 768 ? 108 : 74;
    window.scrollTo({
      top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset),
      behavior: 'smooth',
    });
  };

  const pillars = [
    {
      icon: GraduationCap,
      title: 'B.Tech IT Graduate',
      detail: 'Vidya Jyothi Institute of Technology • 8.08 CGPA',
    },
    {
      icon: Briefcase,
      title: 'Production Software Experience',
      detail: 'Software Developer at Vidyamitra Charitable Trust',
    },
    {
      icon: Award,
      title: 'Scalable Impact',
      detail: 'Engineered web platforms serving 5,000+ users',
    },
    {
      icon: CheckCircle2,
      title: 'Client-Focused Delivery',
      detail: 'Clear communication, clean code & measurable outcomes',
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          icon={UserCheck}
          title="Engineering Scalable Web Solutions With"
          highlight="Clarity & Precision"
          description="Combining solid computer science fundamentals, real-world full-stack delivery, and modern UI/UX craftsmanship."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Portrait & Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl border border-slate-200/90 bg-slate-50 p-4 sm:p-5 shadow-md">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-4">
                <ProfileVisual
                  imageUrl={profile.profileImageUrl}
                  name={profile.fullName}
                  location={profile.location}
                  variant="about"
                />
              </div>

              <div className="rounded-2xl bg-white border border-slate-200/80 p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
                    Based In
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    {profile.location || 'Hyderabad, Telangana, India'}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Freelance Ready
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative & Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 space-y-6"
          >
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
              {profile.aboutHeadline}
            </h3>

            <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              <p>{profile.aboutBio}</p>
              <p>{profile.aboutApproach}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              {pillars.map(({ icon: Icon, title, detail }) => (
                <div
                  key={title}
                  className="rounded-2xl bg-slate-50 border border-slate-200/90 p-4 flex items-start gap-3 hover:border-sky-300 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{title}</h4>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button type="button" onClick={onOpenResume} className="btn btn-primary cursor-pointer">
                <Download size={16} />
                Download Resume
              </button>
              <button
                type="button"
                onClick={scrollToContact}
                className="btn btn-outline-blue cursor-pointer"
              >
                Discuss Your Project
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
