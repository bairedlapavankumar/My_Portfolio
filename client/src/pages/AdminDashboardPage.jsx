import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  Cpu,
  ExternalLink,
  FolderKanban,
  Layers,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Star,
  UserCog,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePortfolio } from '../context/PortfolioContext';
import { portfolioApi } from '../services/api';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { AdminProjectsPanel } from '../components/admin/AdminProjectsPanel';
import { AdminServicesPanel } from '../components/admin/AdminServicesPanel';
import { AdminSkillsPanel } from '../components/admin/AdminSkillsPanel';
import { AdminCertificationsPanel } from '../components/admin/AdminCertificationsPanel';
import { AdminMessagesPanel } from '../components/admin/AdminMessagesPanel';
import { AdminFeedbackPanel } from '../components/admin/AdminFeedbackPanel';
import { AdminProfilePanel } from '../components/admin/AdminProfilePanel';

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'services', label: 'Services', icon: Layers },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'certifications', label: 'Credentials', icon: Award },
  { id: 'messages', label: 'Inquiries', icon: Mail },
  { id: 'feedback', label: 'Ratings', icon: Star },
  { id: 'profile', label: 'Profile & Security', icon: UserCog },
];

export const AdminDashboardPage = () => {
  const { admin, logout } = useAuth();
  const { portfolio, refreshPortfolio } = usePortfolio();

  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [feedbackItems, setFeedbackItems] = useState([]);
  const [toast, setToast] = useState({ text: '', type: '' });

  useDocumentMeta({
    title: 'Admin Dashboard — Portfolio CMS',
    description: 'Manage projects, services, skills, certifications, inquiries, and profile settings.',
  });

  const notify = useCallback((text, type = 'success') => {
    setToast({ text, type });
    setTimeout(() => setToast({ text: '', type: '' }), 4500);
  }, []);

  const loadMessages = useCallback(async () => {
    try {
      const res = await portfolioApi.getMessages();
      if (res?.data) setMessages(res.data);
    } catch {
      setMessages([]);
    }
  }, []);

  const loadFeedback = useCallback(async () => {
    try {
      const res = await portfolioApi.getAdminFeedback();
      if (res?.data) setFeedbackItems(res.data);
    } catch {
      setFeedbackItems([]);
    }
  }, []);

  useEffect(() => {
    loadMessages();
    loadFeedback();
  }, [loadMessages, loadFeedback]);

  const unreadCount = messages.filter((m) => m.status === 'new').length;

  const stats = [
    { label: 'Projects', value: (portfolio?.projects || []).length, tab: 'projects' },
    { label: 'Services', value: (portfolio?.services || []).length, tab: 'services' },
    { label: 'Skill Groups', value: (portfolio?.skills || []).length, tab: 'skills' },
    { label: 'Credentials', value: (portfolio?.certifications || []).length, tab: 'certifications' },
    { label: 'Unread Inquiries', value: unreadCount, tab: 'messages' },
    { label: 'Work Ratings', value: feedbackItems.length, tab: 'feedback' },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Admin Top Header matching reference Admin Portal */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40 px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((p) => !p)}
              className="lg:hidden p-1.5 text-slate-300 hover:text-white rounded-md"
              aria-label="Toggle admin navigation"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0f4c81] to-[#0284c7] flex items-center justify-center font-heading font-extrabold text-xs">
                PK
              </div>
              <span className="font-black text-[10px] tracking-wider px-2.5 py-0.5 rounded border uppercase bg-emerald-950 text-emerald-300 border-emerald-800">
                ADMIN PORTAL
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
            >
              View Public Site <ExternalLink size={12} />
            </Link>
            <div className="flex items-center gap-2.5 border-l border-slate-700 pl-4">
              <div className="text-right hidden sm:block">
                <div className="font-bold text-slate-200">{admin?.name || 'Administrator'}</div>
                <div className="text-[10px] text-slate-400">{admin?.email}</div>
              </div>
              <button
                type="button"
                onClick={logout}
                className="p-2 rounded-lg bg-slate-800 hover:bg-rose-950 hover:text-rose-400 text-slate-300 transition-colors cursor-pointer"
                title="Log out"
              >
                <LogOut size={16} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex relative">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? 'fixed inset-y-0 left-0 z-30 pt-16' : 'hidden'
          } lg:static lg:flex lg:pt-4 w-64 bg-white border-r border-slate-200 flex-col justify-between p-4 shrink-0 shadow-xs`}
        >
          <nav className="space-y-1">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">
              Portfolio CMS
            </p>
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setActiveTab(id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-sky-50 text-sky-700 border border-sky-200/80'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon size={16} />
                    {label}
                  </span>
                  {id === 'messages' && unreadCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold">
                      {unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-[11px] text-slate-500">
            Changes saved here persist to MongoDB and reflect immediately on the public portfolio.
          </div>
        </aside>

        {/* Main Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {toast.text && (
            <div
              className={`mb-5 rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold flex items-center gap-2 border ${
                toast.type === 'error'
                  ? 'bg-rose-50 border-rose-200 text-rose-800'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-800'
              }`}
            >
              <CheckCircle2 size={16} />
              <span>{toast.text}</span>
            </div>
          )}

          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900">Portfolio Overview</h1>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Welcome back, {admin?.name}. Select a section below to manage live portfolio content.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {stats.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => setActiveTab(s.tab)}
                    className="bg-white rounded-2xl border border-slate-200 p-4 text-left hover:border-sky-300 hover:shadow-md transition-all cursor-pointer"
                  >
                    <p className="text-2xl font-extrabold text-slate-900">{s.value}</p>
                    <p className="text-xs font-semibold text-slate-500 mt-1">{s.label}</p>
                  </button>
                ))}
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h2 className="text-base font-extrabold text-slate-900 mb-3">Quick Actions</h2>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveTab('projects')}
                    className="btn btn-primary !py-2 !px-4 !text-xs cursor-pointer"
                  >
                    Manage Projects & Thumbnails
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('messages')}
                    className="btn btn-success !py-2 !px-4 !text-xs cursor-pointer"
                  >
                    Review Client Inquiries ({unreadCount} New)
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('profile')}
                    className="btn btn-outline-blue !py-2 !px-4 !text-xs cursor-pointer"
                  >
                    Update Profile & Resume
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <AdminProjectsPanel
              projects={portfolio?.projects || []}
              onChanged={refreshPortfolio}
              notify={notify}
            />
          )}

          {activeTab === 'services' && (
            <AdminServicesPanel
              services={portfolio?.services || []}
              onChanged={refreshPortfolio}
              notify={notify}
            />
          )}

          {activeTab === 'skills' && (
            <AdminSkillsPanel
              skills={portfolio?.skills || []}
              onChanged={refreshPortfolio}
              notify={notify}
            />
          )}

          {activeTab === 'certifications' && (
            <AdminCertificationsPanel
              certifications={portfolio?.certifications || []}
              onChanged={refreshPortfolio}
              notify={notify}
            />
          )}

          {activeTab === 'messages' && (
            <AdminMessagesPanel
              messages={messages}
              onReload={loadMessages}
              notify={notify}
            />
          )}

          {activeTab === 'feedback' && (
            <AdminFeedbackPanel
              feedbackItems={feedbackItems}
              onReload={async () => {
                await loadFeedback();
                await refreshPortfolio();
              }}
              notify={notify}
            />
          )}

          {activeTab === 'profile' && (
            <AdminProfilePanel
              profile={portfolio?.profile}
              onChanged={refreshPortfolio}
              notify={notify}
            />
          )}
        </main>
      </div>
    </div>
  );
};
