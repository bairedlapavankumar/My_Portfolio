import { Download, Mail, MapPin, Phone, Printer, X } from 'lucide-react';
import { resolveAssetUrl } from '../services/api';

export const ResumeModal = ({ open, onClose, portfolio }) => {
  if (!open) return null;

  const { profile = {}, skills = [], projects = [], certifications = [] } = portfolio || {};
  const customResume = resolveAssetUrl(profile.resumeUrl);
  const hasUploadedPdf = customResume && customResume !== '#contact';

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
    >
      <div
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800 no-print">
          <div>
            <p className="text-xs uppercase tracking-wider text-sky-400 font-bold">Curriculum Vitae</p>
            <h3 className="text-base sm:text-lg font-bold text-white">{profile.fullName}</h3>
          </div>
          <div className="flex items-center gap-2">
            {hasUploadedPdf && (
              <a
                href={customResume}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-success !py-2 !px-3.5 !text-xs"
              >
                <Download size={14} />
                Download PDF
              </a>
            )}
            <button
              type="button"
              onClick={handlePrint}
              className="btn btn-primary !py-2 !px-3.5 !text-xs"
            >
              <Printer size={14} />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
              aria-label="Close resume preview"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6 text-slate-800">
          {/* Header */}
          <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">{profile.fullName}</h2>
              <p className="text-sm font-semibold text-sky-700 mt-0.5">
                {profile.professionalTitle}
              </p>
            </div>
            <div className="text-xs text-slate-600 space-y-1">
              <p className="flex items-center gap-1.5">
                <MapPin size={13} className="text-sky-600" />
                {profile.location}
              </p>
              <p className="flex items-center gap-1.5">
                <Mail size={13} className="text-sky-600" />
                {profile.email}
              </p>
              <p className="flex items-center gap-1.5">
                <Phone size={13} className="text-sky-600" />
                {profile.phone}
              </p>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
              Professional Summary
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed">{profile.aboutBio}</p>
          </div>

          {/* Experience */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
              Experience
            </h4>
            <div className="space-y-3">
              {(profile.experience || []).map((exp, idx) => (
                <div key={idx} className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-bold text-slate-900 text-sm">
                      {exp.role} — <span className="text-sky-700">{exp.organization}</span>
                    </p>
                    <span className="text-xs font-semibold text-slate-500">{exp.period}</span>
                  </div>
                  <ul className="mt-2 space-y-1 text-xs text-slate-700 list-disc list-inside">
                    {(exp.highlights || []).map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
              Education
            </h4>
            {(profile.education || []).map((edu, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-2"
              >
                <div>
                  <p className="font-bold text-slate-900 text-sm">{edu.degree}</p>
                  <p className="text-xs text-slate-600">{edu.institution}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-semibold text-slate-500 block">{edu.period}</span>
                  <span className="text-xs font-bold text-emerald-700">
                    {edu.scoreLabel}: {edu.scoreValue}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
              Technical Skills
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {skills.map((group) => (
                <div key={group._id || group.category} className="text-xs bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <span className="font-bold text-slate-900">{group.category}: </span>
                  <span className="text-slate-600">{(group.items || []).join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
              Key Projects
            </h4>
            <div className="space-y-2.5">
              {projects.slice(0, 4).map((proj) => (
                <div key={proj._id || proj.title} className="text-xs border-l-2 border-sky-600 pl-3">
                  <p className="font-bold text-slate-900">{proj.title}</p>
                  <p className="text-slate-600 mt-0.5">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Achievements */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
              Certifications & Achievements
            </h4>
            <ul className="space-y-1 text-xs text-slate-700 list-disc list-inside">
              {certifications.map((cert) => (
                <li key={cert._id || cert.title}>
                  <span className="font-semibold text-slate-900">{cert.title}</span> — {cert.issuer}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
