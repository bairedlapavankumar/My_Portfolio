import { Code2, MapPin, ShieldCheck } from 'lucide-react';
import { resolveAssetUrl } from '../services/api';

export const ProfileVisual = ({
  imageUrl,
  name = 'Bairedla Pavan Kumar',
  location = 'Hyderabad, India',
  variant = 'hero',
}) => {
  const resolved = resolveAssetUrl(imageUrl);

  if (resolved) {
    return (
      <div className="relative w-full h-full overflow-hidden rounded-2xl bg-slate-900">
        <img
          src={resolved}
          alt={`${name} — Freelance Full-Stack Web Developer`}
          loading="lazy"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
      </div>
    );
  }

  const isDark = variant === 'hero';

  return (
    <div
      className={`relative w-full h-full rounded-2xl overflow-hidden flex flex-col items-center justify-center p-6 text-center ${
        isDark
          ? 'bg-gradient-to-br from-[#081b30] via-[#0d2744] to-[#062e2a] border border-white/10'
          : 'bg-gradient-to-br from-slate-900 via-[#0a233d] to-[#0f3d66] border border-slate-200'
      }`}
    >
      {/* Subtle geometric backdrop rings */}
      <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-sky-500/15 blur-2xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-40 h-40 rounded-full bg-emerald-500/15 blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center">
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br from-sky-500 via-cyan-500 to-emerald-500 p-[2px] shadow-xl shadow-sky-950/50 mb-4">
          <div className="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center">
            <span className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              BPK
            </span>
          </div>
        </div>

        <p className="font-heading text-base sm:text-lg font-bold text-white tracking-tight">
          {name}
        </p>
        <p className="text-xs text-sky-300 font-semibold mt-0.5 flex items-center gap-1.5">
          <Code2 size={13} />
          MERN Stack Engineer
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-medium text-slate-200">
            <MapPin size={11} className="text-sky-400" />
            {location}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[11px] font-semibold text-emerald-300">
            <ShieldCheck size={11} />
            Photo Ready
          </span>
        </div>
      </div>
    </div>
  );
};
