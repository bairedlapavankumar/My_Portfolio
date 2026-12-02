import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SectionHeader } from '../components/SectionHeader';

export const ExperienceEducationSection = () => {
  const { portfolio } = usePortfolio();
  const profile = portfolio?.profile || {};
  const experience = profile.experience || [];
  const education = profile.education || [];

  return (
    <section id="experience" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience & Education"
          icon={Briefcase}
          title="Professional Background &"
          highlight="Academic Foundation"
          description="Practical full-stack software engineering impact backed by a strong Information Technology degree."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* Experience Column */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center">
                <Briefcase size={18} />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">Work Experience</h3>
                <p className="text-xs text-slate-500">Industry delivery & user impact</p>
              </div>
            </div>

            <div className="relative pl-6 border-l-2 border-sky-200 space-y-6">
              {experience.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4 }}
                  className="relative rounded-2xl bg-slate-50 border border-slate-200/90 p-5 sm:p-6 shadow-xs"
                >
                  <span className="absolute -left-[33px] top-6 w-4 h-4 rounded-full bg-sky-600 border-4 border-white shadow-xs" />

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold">
                      <Calendar size={12} />
                      {exp.period}
                    </span>
                    {exp.location && (
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-medium">
                        <MapPin size={12} />
                        {exp.location}
                      </span>
                    )}
                  </div>

                  <h4 className="text-lg font-extrabold text-slate-900">{exp.role}</h4>
                  <p className="text-sm font-bold text-sky-700 mb-3">{exp.organization}</p>

                  {exp.summary && (
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                      {exp.summary}
                    </p>
                  )}

                  <ul className="space-y-2">
                    {(exp.highlights || []).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 size={15} className="text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center">
                <GraduationCap size={19} />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">Education</h3>
                <p className="text-xs text-slate-500">Engineering & Information Technology</p>
              </div>
            </div>

            <div className="relative pl-6 border-l-2 border-emerald-200 space-y-6">
              {education.map((edu, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4 }}
                  className="relative rounded-2xl bg-slate-50 border border-slate-200/90 p-5 sm:p-6 shadow-xs"
                >
                  <span className="absolute -left-[33px] top-6 w-4 h-4 rounded-full bg-emerald-600 border-4 border-white shadow-xs" />

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                      <Calendar size={12} />
                      {edu.period}
                    </span>
                    {edu.scoreValue && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-xs font-extrabold">
                        {edu.scoreLabel || 'CGPA'}: {edu.scoreValue}
                      </span>
                    )}
                  </div>

                  <h4 className="text-lg font-extrabold text-slate-900">{edu.degree}</h4>
                  <p className="text-sm font-bold text-emerald-700 mb-3">{edu.institution}</p>

                  <ul className="space-y-2">
                    {(edu.highlights || []).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 size={15} className="text-sky-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
