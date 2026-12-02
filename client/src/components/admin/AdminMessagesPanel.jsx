import { Mail, Trash2 } from 'lucide-react';
import { portfolioApi } from '../../services/api';

const STATUS_STYLES = {
  new: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  read: 'bg-sky-50 text-sky-700 border-sky-200',
  replied: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  archived: 'bg-slate-100 text-slate-600 border-slate-200',
};

export const AdminMessagesPanel = ({ messages, onReload, notify }) => {
  const handleStatusChange = async (id, status) => {
    try {
      await portfolioApi.updateMessageStatus(id, status);
      notify(`Marked message as ${status}.`, 'success');
      await onReload();
    } catch (err) {
      notify(err?.response?.data?.message || 'Failed to update status.', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this contact inquiry?')) return;
    try {
      await portfolioApi.deleteMessage(id);
      notify('Inquiry deleted.', 'success');
      await onReload();
    } catch (err) {
      notify(err?.response?.data?.message || 'Failed to delete inquiry.', 'error');
    }
  };

  if (!messages.length) {
    return (
      <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center">
        <Mail size={28} className="mx-auto text-slate-400 mb-2" />
        <h3 className="font-bold text-slate-800">No Inquiries Yet</h3>
        <p className="text-xs text-slate-500 mt-1">
          Contact form submissions from prospective clients will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {messages.map((msg) => (
        <div
          key={msg._id}
          className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-extrabold text-slate-900 text-base">{msg.subject}</h3>
                <span
                  className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${
                    STATUS_STYLES[msg.status] || STATUS_STYLES.new
                  }`}
                >
                  {msg.status}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1">
                From <span className="font-bold text-slate-900">{msg.fullName}</span> (
                <a href={`mailto:${msg.email}`} className="text-sky-700 hover:underline">
                  {msg.email}
                </a>
                ) • Budget: <span className="font-semibold">{msg.budget || 'Not specified'}</span>
              </p>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={msg.status}
                onChange={(e) => handleStatusChange(msg._id, e.target.value)}
                className="form-field !py-1.5 !px-2.5 !text-xs !w-auto"
              >
                <option value="new">New</option>
                <option value="read">Read</option>
                <option value="replied">Replied</option>
                <option value="archived">Archived</option>
              </select>
              <button
                type="button"
                onClick={() => handleDelete(msg._id)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-700 cursor-pointer"
                title="Delete inquiry"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 text-xs sm:text-sm text-slate-700 whitespace-pre-wrap">
            {msg.message}
          </div>

          <p className="text-[11px] text-slate-400">
            Received {new Date(msg.createdAt).toLocaleString()} • Email Dispatch:{' '}
            {msg.emailSent ? 'Sent via Nodemailer' : 'Saved to Database'}
          </p>
        </div>
      ))}
    </div>
  );
};
