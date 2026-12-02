import { motion } from 'framer-motion';
import { Code2, Cpu } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SectionHeader } from '../components/SectionHeader';
import { IconRenderer } from '../components/IconRenderer';

const ACCENT_STYLES = [
  {
    badge: 'bg-sky-50 text-sky-700 border-sky-200',
    pill: 'hover:bg-sky-50 hover:border-sky-300 hover:text-sky-800',
  },
  {
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    pill: 'hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-800',
  },
  {
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    pill: 'hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-800',
  },
  {
    badge: 'bg-amber-50 text-amber-700 border-amber-200',
    pill: 'hover:bg-amber-50 hover:border-amber-300 hover:text-amber-800',
  },
  {
    badge: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    pill: 'hover:bg-cyan-50 hover:border-cyan-300 hover:text-cyan-800',
  },
];

export const SkillsSection = () => {
  const { portfolio } = usePortfolio();
  const skills = portfolio?.skills || [];

  return (
    <section id="skills" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Stack"
          icon={Cpu}
          title="Technologies & Tools I"
          highlight="Build With"
          description="A cohesive full-stack toolkit spanning modern frontend interfaces, Node.js microservices, relational and NoSQL databases, and cloud infrastructure."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, idx) => {
            const accent = ACCENT_STYLES[idx % ACCENT_STYLES.length];
            return (
              <motion.div
                key={group._id || group.category}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="card-elevate p-6"
              >
                <div className="flex items-start gap-3.5 mb-4">
                  <div
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${accent.badge}`}
                  >
                    <IconRenderer name={group.icon} size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">{group.category}</h3>
                    {group.subtitle && (
                      <p className="text-xs text-slate-500 mt-0.5">{group.subtitle}</p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-100">
                  {(group.items || []).map((skillName) => (
                    <span
                      key={skillName}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/90 text-xs sm:text-sm font-semibold text-slate-800 transition-all cursor-default ${accent.pill}`}
                    >
                      <Code2 size={13} className="text-sky-600 shrink-0" />
                      {skillName}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
