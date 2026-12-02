import { motion } from 'framer-motion';

export const SectionHeader = ({
  eyebrow,
  icon: Icon,
  title,
  highlight,
  description,
  align = 'center',
  dark = false,
}) => {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-10 sm:mb-12 ${isCentered ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 ${
            dark
              ? 'bg-sky-500/10 text-sky-300 border border-sky-400/25'
              : 'bg-sky-50 text-sky-700 border border-sky-200/80'
          }`}
        >
          {Icon && <Icon size={13} className={dark ? 'text-sky-400' : 'text-sky-600'} />}
          <span>{eyebrow}</span>
        </div>
      )}

      <h2
        className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight ${
          dark ? 'text-white' : 'text-slate-900'
        }`}
      >
        {title}{' '}
        {highlight && (
          <span className={dark ? 'gradient-text-hero' : 'gradient-text-blue'}>{highlight}</span>
        )}
      </h2>

      {description && (
        <p
          className={`mt-3 text-sm sm:text-base leading-relaxed ${
            dark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
};
