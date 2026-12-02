import { useState } from 'react';
import { Loader2, Pencil, Plus, Trash2, X } from 'lucide-react';
import { portfolioApi } from '../../services/api';

const EMPTY_SERVICE = {
  title: '',
  icon: 'Layers',
  shortDescription: '',
  deliverablesText: '',
  tag: 'Custom Build',
  order: 0,
  isActive: true,
};

export const AdminServicesPanel = ({ services, onChanged, notify }) => {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_SERVICE);
  const [saving, setSaving] = useState(false);

  const startEdit = (svc) => {
    setEditingId(svc._id);
    setForm({
      title: svc.title || '',
      icon: svc.icon || 'Layers',
      shortDescription: svc.shortDescription || '',
      deliverablesText: (svc.deliverables || []).join(', '),
      tag: svc.tag || 'Custom Build',
      order: svc.order || 0,
      isActive: svc.isActive !== false,
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_SERVICE);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      title: form.title.trim(),
      icon: form.icon.trim() || 'Layers',
      shortDescription: form.shortDescription.trim(),
      deliverables: form.deliverablesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      tag: form.tag.trim(),
      order: Number(form.order) || 0,
      isActive: form.isActive,
    };

    try {
      if (editingId) {
        await portfolioApi.updateService(editingId, payload);
        notify('Service updated.', 'success');
      } else {
        await portfolioApi.createService(payload);
        notify('Service added.', 'success');
      }
      resetForm();
      await onChanged();
    } catch (err) {
      notify(err?.response?.data?.message || 'Failed to save service.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    try {
      await portfolioApi.deleteService(id);
      notify('Service deleted.', 'success');
      if (editingId === id) resetForm();
      await onChanged();
    } catch (err) {
      notify(err?.response?.data?.message || 'Failed to delete service.', 'error');
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      <div className="xl:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs h-fit">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-extrabold text-slate-900">
            {editingId ? 'Edit Service' : 'Add Service'}
          </h2>
          {editingId && (
            <button type="button" onClick={resetForm} className="text-xs text-slate-500 flex items-center gap-1">
              <X size={14} /> Cancel
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Service Title *</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="form-field !py-2"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Icon Name</label>
              <select
                value={form.icon}
                onChange={(e) => setForm({ ...form, icon: e.target.value })}
                className="form-field !py-2"
              >
                {[
                  'Building2',
                  'Briefcase',
                  'Layers',
                  'ShoppingBag',
                  'LayoutDashboard',
                  'RefreshCw',
                  'Server',
                  'Smartphone',
                  'Globe',
                  'Code2',
                ].map((ic) => (
                  <option key={ic} value={ic}>
                    {ic}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Tag Badge</label>
              <input
                type="text"
                value={form.tag}
                onChange={(e) => setForm({ ...form, tag: e.target.value })}
                className="form-field !py-2"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Description *</label>
            <textarea
              rows={3}
              required
              value={form.shortDescription}
              onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
              className="form-field !py-2"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Key Deliverables (comma-separated)
            </label>
            <input
              type="text"
              value={form.deliverablesText}
              onChange={(e) => setForm({ ...form, deliverablesText: e.target.value })}
              className="form-field !py-2"
            />
          </div>

          <div className="flex items-center justify-between pt-1">
            <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              />
              Visible on Public Site
            </label>
            <input
              type="number"
              value={form.order}
              onChange={(e) => setForm({ ...form, order: e.target.value })}
              className="form-field !py-1.5 !w-20 text-center"
              title="Order"
            />
          </div>

          <button type="submit" disabled={saving} className="btn btn-primary w-full !py-2.5 !text-xs cursor-pointer">
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
            {editingId ? 'Save Service' : 'Add Service'}
          </button>
        </form>
      </div>

      <div className="xl:col-span-7 space-y-3">
        {services.map((svc) => (
          <div
            key={svc._id}
            className="bg-white rounded-2xl border border-slate-200 p-4 flex items-start justify-between gap-4 shadow-xs"
          >
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-slate-900 text-sm">{svc.title}</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                  {svc.tag}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1">{svc.shortDescription}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => startEdit(svc)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-sky-100 text-slate-700 hover:text-sky-700 cursor-pointer"
              >
                <Pencil size={15} />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(svc._id)}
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
