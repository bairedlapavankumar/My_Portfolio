import { useState } from 'react';
import { Loader2, Pencil, Plus, Trash2, X } from 'lucide-react';
import { portfolioApi } from '../../services/api';

const EMPTY_CERT = {
  title: '',
  issuer: '',
  year: '2025',
  type: 'certification',
  description: '',
  credentialUrl: '',
  badgeText: 'Verified',
  order: 0,
};

export const AdminCertificationsPanel = ({ certifications, onChanged, notify }) => {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_CERT);
  const [saving, setSaving] = useState(false);

  const startEdit = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title || '',
      issuer: item.issuer || '',
      year: item.year || '2025',
      type: item.type || 'certification',
      description: item.description || '',
      credentialUrl: item.credentialUrl || '',
      badgeText: item.badgeText || 'Verified',
      order: item.order || 0,
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_CERT);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, order: Number(form.order) || 0 };
      if (editingId) {
        await portfolioApi.updateCertification(editingId, payload);
        notify('Credential updated.', 'success');
      } else {
        await portfolioApi.createCertification(payload);
        notify('Credential added.', 'success');
      }
      resetForm();
      await onChanged();
    } catch (err) {
      notify(err?.response?.data?.message || 'Failed to save credential.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this credential?')) return;
    try {
      await portfolioApi.deleteCertification(id);
      notify('Credential deleted.', 'success');
      if (editingId === id) resetForm();
      await onChanged();
    } catch (err) {
      notify(err?.response?.data?.message || 'Failed to delete credential.', 'error');
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      <div className="xl:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs h-fit">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-extrabold text-slate-900">
            {editingId ? 'Edit Certification / Achievement' : 'Add Certification / Achievement'}
          </h2>
          {editingId && (
            <button type="button" onClick={resetForm} className="text-xs text-slate-500 flex items-center gap-1">
              <X size={14} /> Cancel
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Title *</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="form-field !py-2"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Issuer / Organization *</label>
            <input
              type="text"
              required
              value={form.issuer}
              onChange={(e) => setForm({ ...form, issuer: e.target.value })}
              className="form-field !py-2"
            />
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Type</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="form-field !py-2"
              >
                <option value="certification">Certification</option>
                <option value="achievement">Achievement</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Year</label>
              <input
                type="text"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
                className="form-field !py-2"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Badge</label>
              <input
                type="text"
                value={form.badgeText}
                onChange={(e) => setForm({ ...form, badgeText: e.target.value })}
                className="form-field !py-2"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="form-field !py-2"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Credential URL</label>
            <input
              type="url"
              value={form.credentialUrl}
              onChange={(e) => setForm({ ...form, credentialUrl: e.target.value })}
              className="form-field !py-2"
              placeholder="https://..."
            />
          </div>

          <button type="submit" disabled={saving} className="btn btn-primary w-full !py-2.5 !text-xs cursor-pointer">
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
            {editingId ? 'Save Changes' : 'Add Item'}
          </button>
        </form>
      </div>

      <div className="xl:col-span-7 space-y-3">
        {certifications.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-2xl border border-slate-200 p-4 flex items-start justify-between gap-4 shadow-xs"
          >
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                    item.type === 'achievement'
                      ? 'bg-amber-50 text-amber-800 border border-amber-200'
                      : 'bg-sky-50 text-sky-800 border border-sky-200'
                  }`}
                >
                  {item.type}
                </span>
                <span className="text-xs font-bold text-slate-400">{item.year}</span>
              </div>
              <h3 className="font-extrabold text-slate-900 text-sm mt-1">{item.title}</h3>
              <p className="text-xs font-semibold text-sky-700">{item.issuer}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => startEdit(item)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-sky-100 text-slate-700 hover:text-sky-700 cursor-pointer"
              >
                <Pencil size={15} />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item._id)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-700 hover:text-rose-700 cursor-pointer"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
