import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import ProjectsSection from '@/components/ProjectsSection';
import SkillsList from '@/components/SkillsList';
import ExperienceTimeline from '@/components/ExperienceTimeline';
import CertificationsGrid from '@/components/CertificationsGrid';
import ResumeViewer from '@/components/ResumeViewer';
import ContactForm from '@/components/ContactForm';
import AiAssistant from '@/components/AiAssistant';

export default function Home() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main className="flex-grow">
        <Hero />
        <About />
        <ProjectsSection />
        <SkillsList />
        <ExperienceTimeline />
        <CertificationsGrid />
        <ResumeViewer />
        <ContactForm />
        <AiAssistant />
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-100 py-12 px-4 md:px-8 text-center">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-left">
            <span className="font-heading font-extrabold text-sm text-slate-800">
              Sai Chandra Kiran Uppalapati
            </span>
            <p className="text-[11px] text-slate-400 mt-1 font-medium">
              AI Engineer & Agent Developer Portfolio
            </p>
          </div>
          
          <div className="flex gap-6 text-xs font-bold text-slate-500">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
            <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>

          <div className="text-[11px] text-slate-400 font-medium md:text-right">
            <span>&copy; {currentYear} • Designed with Claymorphism & AI</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
