import { motion } from 'framer-motion';
import { Award, BookOpen, ExternalLink, ShieldCheck, Trophy } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SectionHeader } from '../components/SectionHeader';

export const CertificationsSection = () => {
  const { portfolio } = usePortfolio();
  const items = portfolio?.certifications || [];

  const certifications = items.filter((item) => item.type !== 'achievement');
  const achievements = items.filter((item) => item.type === 'achievement');

  return (
    <section id="credentials" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Credentials & Recognition"
          icon={Award}
          title="Certifications &"
          highlight="Key Achievements"
          description="Industry-recognized cloud & programming certifications paired with peer-reviewed research and national hackathon experience."
        />

        {/* Certifications Grid */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-5">
            <ShieldCheck size={18} className="text-sky-700" />
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
              Professional Certifications
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {certifications.map((cert, idx) => (
              <motion.article
                key={cert._id || cert.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="card-elevate p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-sky-50 text-sky-800 border border-sky-200 text-[10px] font-bold uppercase tracking-wider">
                      {cert.badgeText || 'Verified'}
                    </span>
                    <span className="text-xs font-bold text-slate-400">{cert.year}</span>
                  </div>

                  <h4 className="text-base font-extrabold text-slate-900 leading-snug mb-1.5">
                    {cert.title}
                  </h4>
                  <p className="text-xs font-bold text-sky-700 mb-3">{cert.issuer}</p>

                  {cert.description && (
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {cert.description}
                    </p>
                  )}
                </div>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-sky-800"
                  >
                    Verify Credential <ExternalLink size={13} />
                  </a>
                )}
              </motion.article>
            ))}
          </div>
        </div>

        {/* Achievements Grid */}
        {achievements.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-5">
              <Trophy size={18} className="text-amber-600" />
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                Research & Hackathon Achievements
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {achievements.map((ach, idx) => {
                const isPublication = (ach.title || '').toLowerCase().includes('research');
                const BadgeIcon = isPublication ? BookOpen : Trophy;

                return (
                  <motion.article
                    key={ach._id || ach.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-xs hover:shadow-lg hover:border-amber-300/80 transition-all"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center">
                        <BadgeIcon size={17} />
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold uppercase tracking-wider">
                        {ach.badgeText || 'Achievement'}
                      </span>
                    </div>

                    <h4 className="text-base font-extrabold text-slate-900 leading-snug mb-1.5">
                      {ach.title}
                    </h4>
                    <p className="text-xs font-semibold text-slate-500 mb-2">{ach.issuer}</p>
                    {ach.description && (
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {ach.description}
                      </p>
                    )}
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
