import { useState } from 'react';
import { Loader2, Pencil, Plus, Trash2, X } from 'lucide-react';
import { portfolioApi } from '../../services/api';

const EMPTY_SKILL = {
  category: '',
  icon: 'Code2',
  subtitle: '',
  itemsText: '',
  order: 0,
};

export const AdminSkillsPanel = ({ skills, onChanged, notify }) => {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_SKILL);
  const [saving, setSaving] = useState(false);

  const startEdit = (skill) => {
    setEditingId(skill._id);
    setForm({
      category: skill.category || '',
      icon: skill.icon || 'Code2',
      subtitle: skill.subtitle || '',
      itemsText: (skill.items || []).join(', '),
      order: skill.order || 0,
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_SKILL);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      category: form.category.trim(),
      icon: form.icon,
      subtitle: form.subtitle.trim(),
      items: form.itemsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      order: Number(form.order) || 0,
    };

    try {
      if (editingId) {
        await portfolioApi.updateSkill(editingId, payload);
        notify('Skill category updated.', 'success');
      } else {
        await portfolioApi.createSkill(payload);
        notify('Skill category added.', 'success');
      }
      resetForm();
      await onChanged();
    } catch (err) {
      notify(err?.response?.data?.message || 'Failed to save skill category.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this skill category?')) return;
    try {
      await portfolioApi.deleteSkill(id);
      notify('Skill category deleted.', 'success');
      if (editingId === id) resetForm();
      await onChanged();
    } catch (err) {
      notify(err?.response?.data?.message || 'Failed to delete skill category.', 'error');
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      <div className="xl:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs h-fit">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-extrabold text-slate-900">
            {editingId ? 'Edit Skill Category' : 'Add Skill Category'}
          </h2>
          {editingId && (
            <button type="button" onClick={resetForm} className="text-xs text-slate-500 flex items-center gap-1">
              <X size={14} /> Cancel
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Category Name *</label>
            <input
              type="text"
              required
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="form-field !py-2"
              placeholder="e.g., Frontend"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Icon</label>
              <select
                value={form.icon}
                onChange={(e) => setForm({ ...form, icon: e.target.value })}
                className="form-field !py-2"
              >
                {['Monitor', 'ServerCog', 'Database', 'Code2', 'Cloud', 'Layers', 'Sparkles'].map((ic) => (
                  <option key={ic} value={ic}>
                    {ic}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Order</label>
              <input
                type="number"
                value={form.order}
                onChange={(e) => setForm({ ...form, order: e.target.value })}
                className="form-field !py-2"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Subtitle</label>
            <input
              type="text"
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              className="form-field !py-2"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Skills (comma-separated) *
            </label>
            <textarea
              rows={3}
              required
              value={form.itemsText}
              onChange={(e) => setForm({ ...form, itemsText: e.target.value })}
              className="form-field !py-2"
              placeholder="React.js, JavaScript, HTML5, CSS3"
            />
          </div>

          <button type="submit" disabled={saving} className="btn btn-primary w-full !py-2.5 !text-xs cursor-pointer">
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
            {editingId ? 'Save Skill Group' : 'Add Skill Group'}
          </button>
        </form>
      </div>

      <div className="xl:col-span-7 space-y-3">
        {skills.map((group) => (
          <div
            key={group._id}
            className="bg-white rounded-2xl border border-slate-200 p-4 flex items-start justify-between gap-4 shadow-xs"
          >
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm">{group.category}</h3>
              <p className="text-xs text-slate-500">{group.subtitle}</p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {(group.items || []).map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-0.5 rounded-lg bg-sky-50 border border-sky-200 text-sky-800 text-xs font-semibold"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => startEdit(group)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-sky-100 text-slate-700 hover:text-sky-700 cursor-pointer"
              >
                <Pencil size={15} />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(group._id)}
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
