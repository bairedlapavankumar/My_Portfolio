import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageSquareQuote,
  Send,
  Star,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { portfolioApi } from '../services/api';
import { SectionHeader } from '../components/SectionHeader';

const RATING_LABELS = {
  1: 'Needs Improvement',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Excellent Work',
};

const StarRow = ({ value, size = 16 }) => (
  <div className="inline-flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        size={size}
        className={
          star <= value
            ? 'text-amber-400 fill-amber-400'
            : 'text-slate-300 fill-transparent'
        }
      />
    ))}
  </div>
);

export const FeedbackSection = () => {
  const { portfolio, refreshPortfolio } = usePortfolio();
  const feedbackList = portfolio?.feedback || [];
  const stats = portfolio?.feedbackStats || {
    averageRating: 0,
    totalReviews: 0,
    breakdown: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
  };
  const projects = portfolio?.projects || [];

  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [form, setForm] = useState({
    clientName: '',
    roleOrCompany: '',
    projectTitle: '',
    comment: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const activeStar = hoverRating || rating;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', text: '' });

    if (!form.clientName.trim()) {
      setStatus({ type: 'error', text: 'Please enter your name.' });
      return;
    }
    if (!form.comment.trim() || form.comment.trim().length < 8) {
      setStatus({
        type: 'error',
        text: 'Please share at least 8 characters of feedback about my work.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await portfolioApi.submitFeedback({
        clientName: form.clientName.trim(),
        roleOrCompany: form.roleOrCompany.trim(),
        projectTitle: form.projectTitle.trim(),
        rating,
        comment: form.comment.trim(),
      });
      setStatus({
        type: 'success',
        text: res?.message || 'Thank you! Your rating and feedback are now live.',
      });
      setForm({ clientName: '', roleOrCompany: '', projectTitle: '', comment: '' });
      setRating(5);
      await refreshPortfolio();
    } catch (err) {
      setStatus({
        type: 'error',
        text: err?.response?.data?.message || 'Unable to submit feedback right now.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="feedback" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Client Trust & Feedback"
          icon={MessageSquareQuote}
          title="Rate My Work &"
          highlight="Share Your Experience"
          description="Worked with me or explored my applications? Leave a star rating and honest feedback—every review helps improve future builds."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Left: Overall Rating Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#050e1a] via-[#0a1b2e] to-[#0f2c4d] text-white p-6 sm:p-8 shadow-xl border border-sky-950"
          >
            <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
                  Overall Work Rating
                </p>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="font-heading text-4xl sm:text-5xl font-extrabold text-white">
                    {stats.totalReviews > 0 ? stats.averageRating.toFixed(1) : '—'}
                  </span>
                  <span className="text-sm text-slate-400 font-semibold">/ 5.0</span>
                </div>
                <div className="mt-2">
                  <StarRow value={Math.round(stats.averageRating)} size={18} />
                </div>
              </div>

              <div className="text-right">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
                  {stats.totalReviews} {stats.totalReviews === 1 ? 'Review' : 'Reviews'}
                </span>
                <p className="text-[11px] text-slate-400 mt-2">Verified Submissions</p>
              </div>
            </div>

            {/* 5 to 1 Star Distribution */}
            <div className="space-y-2.5 pt-6">
              {[5, 4, 3, 2, 1].map((starLevel) => {
                const count = stats.breakdown?.[starLevel] || 0;
                const pct =
                  stats.totalReviews > 0 ? Math.round((count / stats.totalReviews) * 100) : 0;
                return (
                  <div key={starLevel} className="flex items-center gap-3 text-xs">
                    <span className="w-8 font-bold text-slate-200 inline-flex items-center gap-1">
                      {starLevel}
                      <Star size={11} className="text-amber-400 fill-amber-400" />
                    </span>
                    <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-slate-400 font-semibold">{count}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Interactive Rating Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 rounded-3xl bg-slate-50 border border-slate-200/90 p-6 sm:p-8 shadow-md"
          >
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-1">
              Leave a Rating & Review
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mb-5">
              Select a star rating and share your feedback on collaboration, UI/UX, or engineering
              quality.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {status.text && (
                <div
                  role="alert"
                  className={`rounded-2xl p-3.5 flex items-start gap-2.5 text-xs sm:text-sm border ${
                    status.type === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-rose-50 border-rose-200 text-rose-900'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 size={17} className="text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle size={17} className="text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <span className="font-medium">{status.text}</span>
                </div>
              )}

              {/* Interactive Star Selector */}
              <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="block text-xs font-bold text-slate-700">Your Rating *</span>
                  <span className="text-xs font-semibold text-sky-700">
                    {RATING_LABELS[activeStar]} ({activeStar}/5)
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="p-1 rounded-lg hover:scale-110 transition-transform cursor-pointer"
                      aria-label={`Rate ${star} out of 5 stars`}
                    >
                      <Star
                        size={26}
                        className={
                          star <= activeStar
                            ? 'text-amber-400 fill-amber-400 drop-shadow-xs'
                            : 'text-slate-300 fill-transparent'
                        }
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="fb-clientName"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    Your Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="fb-clientName"
                    type="text"
                    required
                    value={form.clientName}
                    onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                    placeholder="e.g., Priya Sharma"
                    className="form-field"
                  />
                </div>

                <div>
                  <label
                    htmlFor="fb-roleOrCompany"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    Role / Organization <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <input
                    id="fb-roleOrCompany"
                    type="text"
                    value={form.roleOrCompany}
                    onChange={(e) => setForm({ ...form, roleOrCompany: e.target.value })}
                    placeholder="e.g., Product Lead / Client"
                    className="form-field"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="fb-projectTitle"
                  className="block text-xs font-bold text-slate-700 mb-1.5"
                >
                  Project / Service Reviewed{' '}
                  <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <select
                  id="fb-projectTitle"
                  value={form.projectTitle}
                  onChange={(e) => setForm({ ...form, projectTitle: e.target.value })}
                  className="form-field"
                >
                  <option value="">General Work & Portfolio</option>
                  {projects.map((p) => (
                    <option key={p._id || p.title} value={p.title}>
                      {p.title}
                    </option>
                  ))}
                  <option value="Freelance Web Development">Freelance Web Development</option>
                </select>
              </div>

              <div>
                <label htmlFor="fb-comment" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Your Feedback <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="fb-comment"
                  rows={3}
                  required
                  value={form.comment}
                  onChange={(e) => setForm({ ...form, comment: e.target.value })}
                  placeholder="Share what stood out about the design, responsiveness, code quality, or collaboration..."
                  className="form-field resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary !px-6 !py-3 text-xs sm:text-sm cursor-pointer disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Submitting Rating...
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Submit Feedback
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>

        {/* Submitted Feedback Cards */}
        {feedbackList.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {feedbackList.map((item, idx) => (
              <motion.article
                key={item._id || idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.25) }}
                className="card-elevate p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <StarRow value={item.rating} size={15} />
                    <span className="text-[11px] font-bold text-slate-400">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
                    &ldquo;{item.comment}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">{item.clientName}</p>
                    {item.roleOrCompany && (
                      <p className="text-xs text-slate-500">{item.roleOrCompany}</p>
                    )}
                  </div>
                  {item.projectTitle && (
                    <span className="px-2.5 py-1 rounded-full bg-sky-50 text-sky-800 border border-sky-200/80 text-[10px] font-bold">
                      {item.projectTitle}
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-slate-50 border border-dashed border-slate-300 p-8 text-center">
            <Star size={24} className="mx-auto text-amber-400 fill-amber-400 mb-2" />
            <p className="text-sm font-bold text-slate-800">No feedback submitted yet</p>
            <p className="text-xs text-slate-500 mt-1">
              Use the rating form above to be the first to review Bairedla Pavan Kumar&apos;s work.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
