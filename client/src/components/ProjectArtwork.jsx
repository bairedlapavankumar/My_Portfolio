import { Activity, BookOpen, Briefcase, Compass, Layers } from 'lucide-react';
import { resolveAssetUrl } from '../services/api';

export const ProjectArtwork = ({ project }) => {
  const thumb = resolveAssetUrl(project.thumbnailUrl);

  if (thumb) {
    return (
      <img
        src={thumb}
        alt={project.title}
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
    );
  }

  const lower = (project.title || '').toLowerCase();

  let theme = {
    gradient: 'from-slate-900 via-[#0a2540] to-[#0f4c81]',
    accent: 'text-sky-400',
    pill: 'bg-sky-500/20 text-sky-200 border-sky-400/30',
    Icon: Layers,
    previewLabel: 'MERN Application',
    bars: ['72%', '88%', '64%'],
  };

  if (lower.includes('health') || lower.includes('fitness')) {
    theme = {
      gradient: 'from-[#062238] via-[#0a3642] to-[#064e3b]',
      accent: 'text-emerald-400',
      pill: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30',
      Icon: Activity,
      previewLabel: 'AI Wellness & Trainer Sync',
      bars: ['86%', '68%', '92%'],
    };
  } else if (lower.includes('explore') || lower.includes('world') || lower.includes('travel')) {
    theme = {
      gradient: 'from-[#071b33] via-[#0f3d66] to-[#0284c7]',
      accent: 'text-sky-300',
      pill: 'bg-sky-400/20 text-sky-100 border-sky-300/30',
      Icon: Compass,
      previewLabel: 'Global Travel Discovery',
      bars: ['78%', '90%', '58%'],
    };
  } else if (lower.includes('employability')) {
    theme = {
      gradient: 'from-[#061c36] via-[#0f3d66] to-[#047857]',
      accent: 'text-emerald-300',
      pill: 'bg-emerald-400/20 text-emerald-100 border-emerald-300/30',
      Icon: Briefcase,
      previewLabel: 'Employability Aid Portal',
      bars: ['88%', '76%', '90%'],
    };
  } else if (lower.includes('vidyamitra') || lower.includes('library') || lower.includes('material')) {
    theme = {
      gradient: 'from-[#09192e] via-[#132c52] to-[#064e3b]',
      accent: 'text-amber-300',
      pill: 'bg-amber-400/20 text-amber-100 border-amber-300/30',
      Icon: BookOpen,
      previewLabel: '5,000+ Learners Portal',
      bars: ['94%', '81%', '75%'],
    };
  }

  const { Icon } = theme;

  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br ${theme.gradient} p-5 flex flex-col justify-between overflow-hidden`}
    >
      {/* Decorative grid */}
      <div className="absolute inset-0 hero-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10 blur-2xl pointer-events-none" />

      <div className="relative z-10 flex items-center justify-between">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${theme.pill}`}
        >
          <Icon size={12} />
          {theme.previewLabel}
        </span>
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-rose-400/80" />
          <span className="w-2 h-2 rounded-full bg-amber-400/80" />
          <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
        </div>
      </div>

      {/* Stylized UI wireframe cards inside thumbnail */}
      <div className="relative z-10 mt-3 rounded-xl bg-slate-950/55 border border-white/15 p-3 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2">
            <div className={`w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center ${theme.accent}`}>
              <Icon size={15} />
            </div>
            <div>
              <p className="text-[11px] font-bold text-white leading-tight line-clamp-1">
                {project.title}
              </p>
              <p className="text-[10px] text-slate-400">{project.category || 'Full-Stack App'}</p>
            </div>
          </div>
          <span className="text-[10px] font-semibold text-emerald-300 bg-emerald-500/15 px-2 py-0.5 rounded">
            MERN
          </span>
        </div>

        <div className="space-y-1.5">
          {theme.bars.map((w, idx) => (
            <div key={idx} className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400"
                style={{ width: w }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
