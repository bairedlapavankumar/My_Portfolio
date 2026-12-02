import { useEffect, useState } from 'react';
import { Loader2, Save, Shield, Upload } from 'lucide-react';
import { portfolioApi, resolveAssetUrl } from '../../services/api';

export const AdminProfilePanel = ({ profile, onChanged, notify }) => {
  const [form, setForm] = useState({
    fullName: '',
    brandSubtitle: '',
    professionalTitle: '',
    heroHeading: '',
    heroSubtitle: '',
    heroIntro: '',
    availabilityBadge: '',
    complianceBadge: '',
    aboutHeadline: '',
    aboutBio: '',
    aboutApproach: '',
    location: '',
    email: '',
    phone: '',
    profileImageUrl: '',
    resumeUrl: '',
    githubUrl: '',
    linkedinUrl: '',
    copyrightText: '',
  });
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState('');
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '' });
  const [updatingPwd, setUpdatingPwd] = useState(false);

  useEffect(() => {
    if (profile) {
      setForm((prev) => ({
        ...prev,
        ...profile,
      }));
    }
  }, [profile]);

  const handleUpload = async (field, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingField(field);
    try {
      const res = await portfolioApi.uploadFile(file);
      setForm((prev) => ({ ...prev, [field]: res.url }));
      notify('File uploaded. Remember to click Save Profile Changes.', 'success');
    } catch (err) {
      notify(err?.response?.data?.message || 'File upload failed.', 'error');
    } finally {
      setUploadingField('');
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await portfolioApi.updateProfile(form);
      notify('Personal profile information updated.', 'success');
      await onChanged();
    } catch (err) {
      notify(err?.response?.data?.message || 'Failed to update profile.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setUpdatingPwd(true);
    try {
      await portfolioApi.updatePassword(passwords);
      notify('Admin password updated successfully.', 'success');
      setPasswords({ currentPassword: '', newPassword: '' });
    } catch (err) {
      notify(err?.response?.data?.message || 'Password update failed.', 'error');
    } finally {
      setUpdatingPwd(false);
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSaveProfile}
        className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">Personal & Brand Profile</h2>
            <p className="text-xs text-slate-500">
              Update hero text, bio, contact details, profile photo, resume PDF, and social URLs.
            </p>
          </div>
          <button type="submit" disabled={saving} className="btn btn-primary !py-2 !px-4 !text-xs cursor-pointer">
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            Save Profile Changes
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
            <input
              type="text"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="form-field !py-2"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Brand Subtitle</label>
            <input
              type="text"
              value={form.brandSubtitle}
              onChange={(e) => setForm({ ...form, brandSubtitle: e.target.value })}
              className="form-field !py-2"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Hero Heading</label>
            <input
              type="text"
              value={form.heroHeading}
              onChange={(e) => setForm({ ...form, heroHeading: e.target.value })}
              className="form-field !py-2"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Hero Subtitle</label>
            <input
              type="text"
              value={form.heroSubtitle}
              onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
              className="form-field !py-2"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Hero Introduction</label>
          <textarea
            rows={2}
            value={form.heroIntro}
            onChange={(e) => setForm({ ...form, heroIntro: e.target.value })}
            className="form-field !py-2"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">About Bio</label>
            <textarea
              rows={4}
              value={form.aboutBio}
              onChange={(e) => setForm({ ...form, aboutBio: e.target.value })}
              className="form-field !py-2"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Client Approach</label>
            <textarea
              rows={4}
              value={form.aboutApproach}
              onChange={(e) => setForm({ ...form, aboutApproach: e.target.value })}
              className="form-field !py-2"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="form-field !py-2"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Phone</label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="form-field !py-2"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Location</label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="form-field !py-2"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">GitHub Profile URL</label>
            <input
              type="url"
              value={form.githubUrl}
              onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
              className="form-field !py-2"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">LinkedIn Profile URL</label>
            <input
              type="url"
              value={form.linkedinUrl}
              onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
              className="form-field !py-2"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Profile Photo</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={form.profileImageUrl}
                onChange={(e) => setForm({ ...form, profileImageUrl: e.target.value })}
                className="form-field !py-2 flex-1"
                placeholder="/uploads/photo.jpg"
              />
              <label className="btn btn-outline-blue !py-2 !px-3 !text-xs cursor-pointer shrink-0">
                {uploadingField === 'profileImageUrl' ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Upload size={14} />
                )}
                Upload
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleUpload('profileImageUrl', e)}
                  className="hidden"
                />
              </label>
            </div>
            {form.profileImageUrl && (
              <img
                src={resolveAssetUrl(form.profileImageUrl)}
                alt="Profile preview"
                className="mt-2 h-16 w-16 rounded-xl object-cover border border-slate-200"
              />
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Resume PDF</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={form.resumeUrl}
                onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })}
                className="form-field !py-2 flex-1"
                placeholder="/uploads/resume.pdf"
              />
              <label className="btn btn-outline-blue !py-2 !px-3 !text-xs cursor-pointer shrink-0">
                {uploadingField === 'resumeUrl' ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Upload size={14} />
                )}
                Upload PDF
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={(e) => handleUpload('resumeUrl', e)}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>
      </form>

      {/* Password Update */}
      <form
        onSubmit={handlePasswordChange}
        className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4 max-w-xl"
      >
        <div className="flex items-center gap-2">
          <Shield size={18} className="text-sky-700" />
          <h3 className="text-sm font-extrabold text-slate-900">Change Admin Password</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="password"
            required
            placeholder="Current password"
            value={passwords.currentPassword}
            onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
            className="form-field !py-2"
          />
          <input
            type="password"
            required
            minLength={8}
            placeholder="New password (8+ chars)"
            value={passwords.newPassword}
            onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
            className="form-field !py-2"
          />
        </div>
        <button type="submit" disabled={updatingPwd} className="btn btn-outline-blue !py-2 !px-4 !text-xs cursor-pointer">
          {updatingPwd ? 'Updating...' : 'Update Password'}
        </button>
      </form>
    </div>
  );
};
