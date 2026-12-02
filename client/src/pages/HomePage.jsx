import { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ResumeModal } from '../components/ResumeModal';
import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { ServicesSection } from '../sections/ServicesSection';
import { SkillsSection } from '../sections/SkillsSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { ExperienceEducationSection } from '../sections/ExperienceEducationSection';
import { CertificationsSection } from '../sections/CertificationsSection';
import { FeedbackSection } from '../sections/FeedbackSection';
import { ContactSection } from '../sections/ContactSection';

export const HomePage = () => {
  const { portfolio } = usePortfolio();
  const [resumeOpen, setResumeOpen] = useState(false);
  const [preselectedSubject, setPreselectedSubject] = useState('');

  useDocumentMeta({
    title: `${portfolio?.profile?.fullName || 'Bairedla Pavan Kumar'} — Freelance Full-Stack Web Developer`,
    description:
      'Freelance Full-Stack & MERN Stack Web Developer in Hyderabad crafting responsive business websites, web applications, REST APIs, and custom admin dashboards.',
  });

  const handleInquireService = (serviceTitle) => {
    setPreselectedSubject(`Inquiry: ${serviceTitle}`);
    const el = document.getElementById('contact');
    if (el) {
      const offset = window.innerWidth >= 768 ? 108 : 74;
      window.scrollTo({
        top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset),
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 selection:bg-sky-500 selection:text-white">
      <Navbar onOpenResume={() => setResumeOpen(true)} />
      {/* Offset spacer matching fixed dual-tier header height */}
      <div className="h-[64px] md:h-[104px] shrink-0" aria-hidden="true" />

      <main className="flex-1">
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <AboutSection onOpenResume={() => setResumeOpen(true)} />
        <ServicesSection onInquireService={handleInquireService} />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceEducationSection />
        <CertificationsSection />
        <FeedbackSection />
        <ContactSection preselectedSubject={preselectedSubject} />
      </main>

      <Footer />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        portfolio={portfolio}
      />
    </div>
  );
};
