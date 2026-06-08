'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '@/data/portfolioData';
import { ExternalLink, ArrowRight, Sparkles, FolderKanban } from 'lucide-react';
import Link from 'next/link';

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function ProjectsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }
    }
  };

  const statusColors: Record<string, string> = {
    "In Development": "bg-amber-100 text-amber-700 border-amber-200/50",
    "Planning": "bg-blue-100 text-primary border-primary/20",
    "Research": "bg-purple-100 text-secondary border-secondary/20",
    "Completed": "bg-emerald-100 text-emerald-700 border-emerald-200/50",
  };

  return (
    <section id="projects" className="py-24 px-4 md:px-8 bg-slate-50/20 scroll-mt-16">
      <div className="w-full max-w-6xl mx-auto">
        
        {/* Section Title */}
        <div className="flex flex-col items-center justify-center mb-16 text-center">
          <div className="flex items-center gap-2 text-primary mb-3">
            <FolderKanban className="w-4 h-4" />
            <span className="font-heading font-extrabold text-xs tracking-wider uppercase">My Lab</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-slate-900">
            Featured Projects
          </h2>
          <div className="w-12 h-1.5 bg-primary rounded-full mt-4" />
        </div>

        {/* Project Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projectsData.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              className="clay-card p-6 flex flex-col justify-between border-white bg-white/70 min-h-[340px]"
            >
              <div>
                {/* Header: Title + Status */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <h3 className="font-heading font-extrabold text-xl text-slate-900">
                    {project.title}
                  </h3>
                  
                  <span className={`px-2.5 py-1 text-[10px] font-extrabold border rounded-full ${statusColors[project.status] || 'bg-slate-100 text-slate-500'}`}>
                    {project.status}
                  </span>
                </div>

                {/* Description */}
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-8">
                  {project.techStack.map((tech) => (
                    <span 
                      key={tech}
                      className="text-[10px] font-bold py-1 px-2.5 rounded-lg bg-slate-100/50 text-slate-600 border border-slate-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="flex items-center justify-between border-t border-slate-100/50 pt-4 mt-auto">
                <div className="flex gap-4">
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    title="View Source on GitHub"
                    className="p-2 rounded-xl bg-white border border-slate-100 hover:text-primary hover:border-primary/10 transition-all cursor-pointer active:scale-90 text-slate-500"
                  >
                    <GithubIcon className="w-4.5 h-4.5" />
                  </a>

                  {project.liveUrl && (
                    <a 
                      href={project.liveUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      title="View Live Site"
                      className="p-2 rounded-xl bg-white border border-slate-100 hover:text-primary hover:border-primary/10 transition-all cursor-pointer active:scale-90 text-slate-500"
                    >
                      <ExternalLink className="w-4.5 h-4.5" />
                    </a>
                  )}
                </div>

                {/* Link to detail case study page */}
                <Link
                  href={`/projects/${project.slug}`}
                  className="flex items-center gap-1.5 font-bold text-xs py-2.5 px-4 clay-button-white border-slate-200"
                >
                  Case Study
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
