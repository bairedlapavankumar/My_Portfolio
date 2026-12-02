import { motion } from 'framer-motion';
import { ArrowRight, Check, Layers } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SectionHeader } from '../components/SectionHeader';
import { IconRenderer } from '../components/IconRenderer';

export const ServicesSection = ({ onInquireService }) => {
  const { portfolio } = usePortfolio();
  const services = portfolio?.services || [];

  return (
    <section id="services" className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Freelance Services"
          icon={Layers}
          title="Tailored Full-Stack Services For"
          highlight="Modern Businesses"
          description="From business websites to full-featured MERN applications, every build is structured for speed, maintainability, and client conversion."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => (
            <motion.article
              key={service._id || service.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
              className="card-elevate p-5 sm:p-6 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-sky-50 to-sky-100 border border-sky-200/80 text-sky-700 flex items-center justify-center group-hover:from-[#0f4c81] group-hover:to-[#0284c7] group-hover:text-white transition-all duration-300">
                    <IconRenderer name={service.icon} size={20} />
                  </div>
                  {service.tag && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 border border-slate-200">
                      {service.tag}
                    </span>
                  )}
                </div>

                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug mb-2">
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  {service.shortDescription}
                </p>

                {Array.isArray(service.deliverables) && service.deliverables.length > 0 && (
                  <ul className="space-y-1.5 mb-5 pt-3 border-t border-slate-100">
                    {service.deliverables.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                        <Check size={13} className="text-emerald-600 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <button
                type="button"
                onClick={() => onInquireService(service.title)}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-sky-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                Inquire Now
                <ArrowRight size={14} />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
