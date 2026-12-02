import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { portfolioApi } from '../services/api';
import { SectionHeader } from '../components/SectionHeader';

const BUDGET_OPTIONS = [
  'Prefer not to say / Flexible',
  'Under ₹15,000 ($200)',
  '₹15,000 – ₹40,000 ($200 – $500)',
  '₹40,000 – ₹1,00,000 ($500 – $1,200)',
  '₹1,00,000+ ($1,200+)',
];

const buildGmailComposeUrl = (toEmail, data = {}) => {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: toEmail || 'pav63874@gmail.com',
  });
  if (data.subject) params.set('su', `[Portfolio Inquiry] ${data.subject}`);
  if (data.message || data.fullName || data.email) {
    const lines = [
      data.fullName ? `Name: ${data.fullName}` : '',
      data.email ? `Reply Email: ${data.email}` : '',
      data.budget ? `Budget: ${data.budget}` : '',
      '',
      data.message || '',
    ]
      .filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''))
      .join('\n');
    params.set('body', lines);
  }
  return `https://mail.google.com/mail/?${params.toString()}`;
};

export const ContactSection = ({ preselectedSubject = '' }) => {
  const { portfolio } = usePortfolio();
  const profile = portfolio?.profile || {};
  const targetEmail = profile.email || 'pav63874@gmail.com';

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    subject: '',
    budget: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '', gmailFallbackUrl: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (preselectedSubject) {
      setForm((prev) => ({
        ...prev,
        subject: preselectedSubject,
      }));
    }
  }, [preselectedSubject]);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please add a project subject.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share at least 10 characters about your project.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', text: '', gmailFallbackUrl: '' });
    if (!validate()) return;

    const submittedSnapshot = { ...form };
    setSubmitting(true);
    try {
      const res = await portfolioApi.submitContact(form);
      const gmailFallbackUrl = res?.emailDispatched
        ? ''
        : buildGmailComposeUrl(targetEmail, submittedSnapshot);
      setStatus({
        type: 'success',
        text: res?.emailDispatched
          ? `Thank you! Your inquiry was emailed directly to ${targetEmail} and saved.`
          : 'Your inquiry has been saved! Click "Open in Gmail" below if you would also like to send it directly via Gmail.',
        gmailFallbackUrl,
      });
      setForm({
        fullName: '',
        email: '',
        subject: '',
        budget: '',
        message: '',
      });
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        `Unable to submit via server right now. You can send your message directly via Gmail (${targetEmail}).`;
      setStatus({
        type: 'error',
        text: msg,
        gmailFallbackUrl: buildGmailComposeUrl(targetEmail, submittedSnapshot),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          icon={MessageSquare}
          title="Have a Project in Mind?"
          highlight="Let's Build Something Together."
          description="Share your goals, timeline, or technical requirements. I'll review your brief and respond with a clear plan."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Dark Info Panel matching reference consultation layout */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#050e1a] via-[#0a1b2e] to-[#0f2c4d] text-white p-6 sm:p-8 flex flex-col justify-between shadow-xl border border-sky-950 relative overflow-hidden"
          >
            <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-sky-500/15 blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
                  <Clock size={13} />
                  Fast 24-Hour Response
                </span>
                <h3 className="text-2xl font-extrabold text-white mt-4">
                  Direct Channels & Availability
                </h3>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  Looking for a dedicated MERN stack freelancer for a new build, redesign, or API
                  integration? Reach out via the form or connect directly below.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors">
                  <a
                    href={`mailto:${targetEmail}`}
                    className="flex items-start gap-3.5 min-w-0 flex-1"
                  >
                    <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-300 flex items-center justify-center shrink-0">
                      <Mail size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Email Address
                      </p>
                      <p className="text-sm font-bold text-white break-all">{targetEmail}</p>
                    </div>
                  </a>
                  <a
                    href={buildGmailComposeUrl(targetEmail)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/35 text-sky-200 border border-sky-400/30 text-[11px] font-bold transition-colors"
                    title="Compose directly in Gmail"
                  >
                    Gmail
                    <ExternalLink size={12} />
                  </a>
                </div>

                <a
                  href={`tel:${(profile.phone || '+918247792305').replace(/\s+/g, '')}`}
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Phone / Call
                    </p>
                    <p className="text-sm font-bold text-white">
                      {profile.phone || '+91 8247792305'}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Location
                    </p>
                    <p className="text-sm font-bold text-white">
                      {profile.location || 'Hyderabad, Telangana, India'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-6 mt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
              <a
                href={profile.linkedinUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-sky-600 text-white text-xs font-bold flex items-center justify-center gap-2 border border-white/15 transition-colors"
              >
                <Linkedin size={15} />
                LinkedIn
              </a>
              <a
                href={profile.githubUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-2 border border-white/15 transition-colors"
              >
                <Github size={15} />
                GitHub
              </a>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-md"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {status.text && (
                <div
                  role="alert"
                  className={`rounded-2xl p-4 flex items-start gap-3 text-sm border ${
                    status.type === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-rose-50 border-rose-200 text-rose-900'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle size={18} className="text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-2 flex-1">
                    <span className="font-medium block">{status.text}</span>
                    {status.gmailFallbackUrl && (
                      <a
                        href={status.gmailFallbackUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-sky-700 text-white text-xs font-bold transition-colors"
                      >
                        <Mail size={13} />
                        Open in Gmail
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="e.g., Arjun Reddy"
                    className={`form-field ${errors.fullName ? '!border-rose-400' : ''}`}
                    required
                  />
                  {errors.fullName && (
                    <p className="text-xs text-rose-600 mt-1 font-medium">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className={`form-field ${errors.email ? '!border-rose-400' : ''}`}
                    required
                  />
                  {errors.email && (
                    <p className="text-xs text-rose-600 mt-1 font-medium">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="subject" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Subject <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="e.g., Full-Stack Web App Development"
                    className={`form-field ${errors.subject ? '!border-rose-400' : ''}`}
                    required
                  />
                  {errors.subject && (
                    <p className="text-xs text-rose-600 mt-1 font-medium">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="budget" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Project Budget <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className="form-field"
                  >
                    <option value="">Select estimated budget</option>
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Project Details / Message <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your website or application goals, key features, and target timeline..."
                  className={`form-field resize-y ${errors.message ? '!border-rose-400' : ''}`}
                  required
                />
                {errors.message && (
                  <p className="text-xs text-rose-600 mt-1 font-medium">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary w-full sm:w-auto !px-8 !py-3.5 disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Sending Inquiry...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Submit Inquiry
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
