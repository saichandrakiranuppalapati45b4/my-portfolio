import { ArrowLeft, ExternalLink, Sparkles, Terminal, Activity, Waypoints, Cpu } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projectsData } from '@/data/portfolioData';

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

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectCaseStudy({ params }: PageProps) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const statusColors: Record<string, string> = {
    "In Development": "bg-amber-100 text-amber-700 border-amber-200/50",
    "Planning": "bg-blue-100 text-primary border-primary/20",
    "Research": "bg-purple-100 text-secondary border-secondary/20",
    "Completed": "bg-emerald-100 text-emerald-700 border-emerald-200/50",
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-16 px-4 md:px-8">
      <div className="w-full max-w-4xl mx-auto">
        
        {/* Navigation Back Link */}
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-primary transition-colors mb-10 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Portfolio
        </Link>

        {/* Project Header Info */}
        <div className="clay-card p-8 border-white bg-white/75 mb-10 text-left">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <h1 className="font-heading font-extrabold text-3xl md:text-4xl text-slate-900 leading-tight">
              {project.title}
            </h1>
            <span className={`px-3.5 py-1.5 text-xs font-extrabold border rounded-full ${statusColors[project.status] || 'bg-slate-100 text-slate-500'}`}>
              {project.status}
            </span>
          </div>

          <p className="text-slate-500 text-sm md:text-base leading-relaxed mb-6">
            {project.description}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100/50 pt-6">
            {/* Tech Tags */}
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span 
                  key={tech}
                  className="text-[10px] font-bold py-1.5 px-3 rounded-lg bg-slate-100/50 text-slate-600 border border-slate-100"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="flex gap-3">
              <a 
                href={project.githubUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 py-2.5 px-4 text-xs font-bold clay-button-white border-slate-200"
              >
                <GithubIcon className="w-4 h-4" />
                Repository
              </a>
              {project.liveUrl && (
                <a 
                  href={project.liveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 py-2.5 px-4 text-xs font-bold clay-button-primary"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Site
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Case Study Details */}
        <div className="space-y-10 text-left">
          
          {/* Section 1: The Problem & The Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="clay-card p-6 border-white bg-white/70">
              <h3 className="font-heading font-extrabold text-base text-slate-800 mb-3 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-rose-600" />
                The Problem
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {project.caseStudy.problem}
              </p>
            </div>
            
            <div className="clay-card p-6 border-white bg-white/70">
              <h3 className="font-heading font-extrabold text-base text-slate-800 mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                The Solution
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {project.caseStudy.solution}
              </p>
            </div>
          </div>

          {/* Section 2: Interactive Architecture Diagram */}
          <div className="clay-card p-8 border-white bg-white/70">
            <h3 className="font-heading font-extrabold text-base text-slate-800 mb-6 flex items-center gap-2">
              <Waypoints className="w-4 h-4 text-primary" />
              System Architecture
            </h3>
            
            <p className="text-xs text-slate-500 leading-relaxed mb-8">
              {project.caseStudy.architecture}
            </p>

            {/* Stylized Visual Flow Map */}
            <div className="p-6 rounded-2xl bg-slate-50/50 border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2">
              
              {/* Box 1 */}
              <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm text-center w-full md:w-40">
                <span className="block font-heading font-extrabold text-[10px] text-primary uppercase mb-1">User Client</span>
                <span className="text-[10px] text-slate-400 font-bold">Interactive UI</span>
              </div>
              
              {/* Connector Arrow */}
              <div className="text-slate-300 font-bold text-lg rotate-90 md:rotate-0">&rarr;</div>
              
              {/* Box 2 */}
              <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm text-center w-full md:w-40">
                <span className="block font-heading font-extrabold text-[10px] text-secondary uppercase mb-1">Orchestrator</span>
                <span className="text-[10px] text-slate-400 font-bold">Routing & Logic</span>
              </div>

              {/* Connector Arrow */}
              <div className="text-slate-300 font-bold text-lg rotate-90 md:rotate-0">&rarr;</div>

              {/* Box 3 */}
              <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm text-center w-full md:w-40">
                <span className="block font-heading font-extrabold text-[10px] text-teal-600 uppercase mb-1">Retrieval Engine</span>
                <span className="text-[10px] text-slate-400 font-bold">Context Vector DB</span>
              </div>

              {/* Connector Arrow */}
              <div className="text-slate-300 font-bold text-lg rotate-90 md:rotate-0">&rarr;</div>

              {/* Box 4 */}
              <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm text-center w-full md:w-40">
                <span className="block font-heading font-extrabold text-[10px] text-slate-800 uppercase mb-1">Foundation LLM</span>
                <span className="text-[10px] text-slate-400 font-bold">Inference Endpoint</span>
              </div>

            </div>
          </div>

          {/* Section 3: Journey & Roadmap */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Journey */}
            <div className="md:col-span-7 clay-card p-6 border-white bg-white/70">
              <h3 className="font-heading font-extrabold text-base text-slate-800 mb-3 flex items-center gap-2">
                <Activity className="w-4 h-4 text-amber-600" />
                Development Journey
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {project.caseStudy.developmentJourney}
              </p>
            </div>

            {/* Roadmap */}
            <div className="md:col-span-5 clay-card p-6 border-white bg-white/70 flex flex-col justify-between">
              <div>
                <h3 className="font-heading font-extrabold text-base text-slate-800 mb-4 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-purple-600" />
                  Roadmap & Future Goals
                </h3>
                
                <ul className="space-y-2.5">
                  {project.caseStudy.futureRoadmap.map((item, idx) => (
                    <li key={idx} className="flex gap-2.5 items-start">
                      <span className="text-[10px] py-0.5 px-1.5 rounded bg-slate-100 text-slate-500 font-bold shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="text-[11px] text-slate-600 font-semibold leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
