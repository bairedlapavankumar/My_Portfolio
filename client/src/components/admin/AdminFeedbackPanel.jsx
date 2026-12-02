import { Eye, EyeOff, Star, Trash2 } from 'lucide-react';
import { portfolioApi } from '../../services/api';

export const AdminFeedbackPanel = ({ feedbackItems, onReload, notify }) => {
  const handleToggle = async (item) => {
    try {
      await portfolioApi.toggleFeedbackApproval(item._id, !item.isApproved);
      notify(
        !item.isApproved ? 'Feedback is now visible on portfolio.' : 'Feedback hidden from public site.',
        'success'
      );
      await onReload();
    } catch (err) {
      notify(err?.response?.data?.message || 'Failed to update feedback visibility.', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this feedback rating permanently?')) return;
    try {
      await portfolioApi.deleteFeedback(id);
      notify('Feedback deleted.', 'success');
      await onReload();
    } catch (err) {
      notify(err?.response?.data?.message || 'Failed to delete feedback.', 'error');
    }
  };

  if (!feedbackItems.length) {
    return (
      <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center">
        <Star size={28} className="mx-auto text-amber-400 mb-2" />
        <h3 className="font-bold text-slate-800">No Client Ratings Yet</h3>
        <p className="text-xs text-slate-500 mt-1">
          Ratings submitted from the portfolio Feedback section will appear here for moderation.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {feedbackItems.map((item) => (
        <div
          key={item._id}
          className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-extrabold text-slate-900 text-base">{item.clientName}</h3>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold">
                  {item.rating}/5 ★
                </span>
                <span
                  className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${
                    item.isApproved
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-slate-100 text-slate-600 border-slate-200'
                  }`}
                >
                  {item.isApproved ? 'Visible' : 'Hidden'}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {item.roleOrCompany || 'Client'}
                {item.projectTitle ? ` • Reviewed: ${item.projectTitle}` : ''}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleToggle(item)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-sky-100 text-slate-700 hover:text-sky-700 text-xs font-bold cursor-pointer"
              >
                {item.isApproved ? <EyeOff size={14} /> : <Eye size={14} />}
                {item.isApproved ? 'Hide' : 'Show'}
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item._id)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-700 cursor-pointer"
                title="Delete feedback"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>

          <p className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 text-xs sm:text-sm text-slate-700">
            &ldquo;{item.comment}&rdquo;
          </p>
        </div>
      ))}
    </div>
  );
};
