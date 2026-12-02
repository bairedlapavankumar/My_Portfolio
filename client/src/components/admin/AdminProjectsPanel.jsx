import { useState } from 'react';
import { Loader2, Pencil, Plus, Trash2, Upload, X } from 'lucide-react';
import { portfolioApi, resolveAssetUrl } from '../../services/api';

const EMPTY_PROJECT = {
  title: '',
  category: 'Full-Stack Web App',
  description: '',
  highlightsText: '',
  technologiesText: '',
  thumbnailUrl: '',
  liveUrl: '',
  githubUrl: '',
  featured: true,
  order: 0,
};

export const AdminProjectsPanel = ({ projects, onChanged, notify }) => {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_PROJECT);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const startEdit = (proj) => {
    setEditingId(proj._id);
    setForm({
      title: proj.title || '',
      category: proj.category || 'Full-Stack Web App',
      description: proj.description || '',
      highlightsText: (proj.highlights || []).join('\n'),
      technologiesText: (proj.technologies || []).join(', '),
      thumbnailUrl: proj.thumbnailUrl || '',
      liveUrl: proj.liveUrl || '',
      githubUrl: proj.githubUrl || '',
      featured: proj.featured !== false,
      order: proj.order || 0,
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_PROJECT);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await portfolioApi.uploadFile(file);
      setForm((prev) => ({ ...prev, thumbnailUrl: res.url }));
      notify('Project thumbnail uploaded successfully.', 'success');
    } catch (err) {
      notify(err?.response?.data?.message || 'Image upload failed.', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      title: form.title.trim(),
      category: form.category.trim(),
      description: form.description.trim(),
      highlights: form.highlightsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      technologies: form.technologiesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      thumbnailUrl: form.thumbnailUrl.trim(),
      liveUrl: form.liveUrl.trim(),
      githubUrl: form.githubUrl.trim(),
      featured: form.featured,
      order: Number(form.order) || 0,
    };

    try {
      if (editingId) {
        await portfolioApi.updateProject(editingId, payload);
        notify('Project updated.', 'success');
      } else {
        await portfolioApi.createProject(payload);
        notify('New project added.', 'success');
      }
      resetForm();
      await onChanged();
    } catch (err) {
      notify(err?.response?.data?.message || 'Failed to save project.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project permanently?')) return;
    try {
      await portfolioApi.deleteProject(id);
      notify('Project deleted.', 'success');
      if (editingId === id) resetForm();
      await onChanged();
    } catch (err) {
      notify(err?.response?.data?.message || 'Failed to delete project.', 'error');
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      {/* Form */}
      <div className="xl:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs h-fit">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-extrabold text-slate-900">
            {editingId ? 'Edit Project' : 'Add New Project'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 inline-flex items-center gap-1"
            >
              <X size={14} /> Cancel
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Project Title *</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="form-field !py-2"
              placeholder="e.g., Health & Fitness Platform"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="form-field !py-2"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Display Order</label>
              <input
                type="number"
                value={form.order}
                onChange={(e) => setForm({ ...form, order: e.target.value })}
                className="form-field !py-2"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Description *</label>
            <textarea
              rows={3}
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="form-field !py-2"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Highlights (one per line)
            </label>
            <textarea
              rows={3}
              value={form.highlightsText}
              onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
              className="form-field !py-2"
              placeholder="Connects users with trainers&#10;Secure database architecture"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Technologies (comma-separated)
            </label>
            <input
              type="text"
              value={form.technologiesText}
              onChange={(e) => setForm({ ...form, technologiesText: e.target.value })}
              className="form-field !py-2"
              placeholder="React.js, Node.js, Express.js, MongoDB"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Project Thumbnail Image
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={form.thumbnailUrl}
                onChange={(e) => setForm({ ...form, thumbnailUrl: e.target.value })}
                className="form-field !py-2 flex-1"
                placeholder="/uploads/... or https://..."
              />
              <label className="btn btn-outline-blue !py-2 !px-3 !text-xs cursor-pointer shrink-0">
                {uploading ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
                Upload
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
            {form.thumbnailUrl && (
              <img
                src={resolveAssetUrl(form.thumbnailUrl)}
                alt="Thumbnail preview"
                className="mt-2 h-24 w-40 object-cover rounded-xl border border-slate-200"
              />
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Live Demo URL</label>
              <input
                type="url"
                value={form.liveUrl}
                onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                className="form-field !py-2"
                placeholder="https://..."
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">GitHub Repo URL</label>
              <input
                type="url"
                value={form.githubUrl}
                onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                className="form-field !py-2"
                placeholder="https://github.com/..."
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="btn btn-primary w-full !py-2.5 !text-xs cursor-pointer"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
            {editingId ? 'Save Project Changes' : 'Add Project'}
          </button>
        </form>
      </div>

      {/* List */}
      <div className="xl:col-span-7 space-y-3">
        {projects.map((proj) => (
          <div
            key={proj._id}
            className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row items-start justify-between gap-4 shadow-xs"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                  {proj.category}
                </span>
                <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">{proj.title}</h3>
              </div>
              <p className="text-xs text-slate-600 line-clamp-2">{proj.description}</p>
              <div className="flex flex-wrap gap-1 pt-1">
                {(proj.technologies || []).map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-semibold"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => startEdit(proj)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-sky-100 text-slate-700 hover:text-sky-700 transition-colors cursor-pointer"
                title="Edit project"
              >
                <Pencil size={15} />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(proj._id)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-700 hover:text-rose-700 transition-colors cursor-pointer"
                title="Delete project"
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
