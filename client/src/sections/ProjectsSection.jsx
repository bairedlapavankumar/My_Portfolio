import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, FolderKanban, Github, Info } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SectionHeader } from '../components/SectionHeader';
import { ProjectArtwork } from '../components/ProjectArtwork';

const isConfiguredUrl = (url) =>
  typeof url === 'string' && /^https?:\/\/.+/i.test(url.trim());

export const ProjectsSection = () => {
  const { portfolio } = usePortfolio();
  const projects = portfolio?.projects || [];
  const [activeCategory, setActiveCategory] = useState('All');
  const [notice, setNotice] = useState('');

  const categories = useMemo(() => {
    const cats = projects.map((p) => p.category).filter(Boolean);
    return ['All', ...Array.from(new Set(cats))];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  const handlePlaceholderClick = (label, projectTitle) => {
    setNotice(
      `${label} link for "${projectTitle}" is currently a placeholder. You can add the live URL anytime from the Admin Dashboard.`
    );
    setTimeout(() => setNotice(''), 5000);
  };

  return (
    <section id="projects" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          icon={FolderKanban}
          title="Production Work &"
          highlight="Engineering Case Studies"
          description="Real-world full-stack applications designed for usability, secure data architecture, and dependable performance."
        />

        {/* Category Filter Tabs */}
        {categories.length > 2 && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-sky-300 hover:text-sky-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {notice && (
          <div className="mb-6 max-w-2xl mx-auto rounded-xl bg-sky-50 border border-sky-200 px-4 py-3 text-xs sm:text-sm text-sky-900 flex items-center gap-2.5 shadow-xs">
            <Info size={16} className="text-sky-600 shrink-0" />
            <span>{notice}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => {
            const hasLive = isConfiguredUrl(project.liveUrl);
            const hasGithub = isConfiguredUrl(project.githubUrl);

            return (
              <motion.article
                key={project._id || project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="card-elevate overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {/* Project Thumbnail */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200/70">
                    <ProjectArtwork project={project} />
                    {project.category && (
                      <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider border border-white/20">
                        {project.category}
                      </span>
                    )}
                  </div>

                  {/* Project Body */}
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2 group-hover:text-sky-700 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {Array.isArray(project.highlights) && project.highlights.length > 0 && (
                      <ul className="space-y-1.5 mb-4">
                        {project.highlights.slice(0, 3).map((hl) => (
                          <li key={hl} className="flex items-start gap-2 text-xs text-slate-700">
                            <CheckCircle2 size={13} className="text-emerald-600 shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Technologies Used */}
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100">
                      {(project.technologies || []).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-sky-50 text-sky-800 border border-sky-200/70 text-[11px] font-semibold"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 grid grid-cols-2 gap-2.5">
                  {hasLive ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary !py-2.5 !px-3 !text-xs justify-center"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handlePlaceholderClick('Live Demo', project.title)}
                      title="Placeholder — configure Live Demo URL in Admin Dashboard"
                      className="btn btn-primary !py-2.5 !px-3 !text-xs justify-center opacity-90 cursor-pointer"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </button>
                  )}

                  {hasGithub ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-3 rounded-xl border border-slate-300 hover:border-slate-900 bg-white hover:bg-slate-900 text-slate-800 hover:text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                    >
                      <Github size={14} />
                      GitHub
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handlePlaceholderClick('GitHub repository', project.title)}
                      title="Placeholder — configure GitHub URL in Admin Dashboard"
                      className="py-2.5 px-3 rounded-xl border border-slate-300 hover:border-slate-900 bg-white hover:bg-slate-900 text-slate-800 hover:text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Github size={14} />
                      GitHub
                    </button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
