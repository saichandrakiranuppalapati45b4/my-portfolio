'use client';

import React from 'react';
import { FileDown, FileText, CheckCircle2, Star, Sparkles, Award } from 'lucide-react';
import { profileData, skillsData, projectsData, certificationsData } from '@/data/portfolioData';

export default function ResumeViewer() {
  const handleDownload = () => {
    // We can create a simulated text/pdf file download or reference a local file
    // Let's create a dynamic text file representing the resume for immediate preview download
    const resumeText = `
SAI CHANDRA KIRAN UPPALAPATI
AI Engineer & AI Agent Developer
Email: ${profileData.email}
GitHub: ${profileData.github}
LinkedIn: ${profileData.linkedin}

=========================================
BIO
${profileData.bio}

=========================================
CORE HEADLINE
"${profileData.headline}"

=========================================
TECHNICAL SKILLS
${skillsData.map(cat => `- ${cat.category}: ${cat.items.join(', ')}`).join('\n')}

=========================================
FEATURED PROJECTS
${projectsData.map(p => `
* ${p.title} (${p.status})
  - Description: ${p.description}
  - Tech Stack: ${p.techStack.join(', ')}
  - Problem Solved: ${p.caseStudy.problem}
  - Architecture: ${p.caseStudy.architecture}
`).join('\n')}

=========================================
CERTIFICATIONS
${certificationsData.map(c => `- ${c.title} (${c.issuer}, ${c.date})`).join('\n')}
    `;

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Sai_Chandra_Kiran_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="resume" className="py-24 px-4 md:px-8 bg-slate-50/20 scroll-mt-16">
      <div className="w-full max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center mb-16 text-center">
          <div className="flex items-center gap-2 text-primary mb-3">
            <FileText className="w-4 h-4" />
            <span className="font-heading font-extrabold text-xs tracking-wider uppercase">Curriculum Vitae</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-slate-900">
            Professional Resume
          </h2>
          <div className="w-12 h-1.5 bg-primary rounded-full mt-4" />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block - Resume Summary Specs */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="clay-card p-6 border-white bg-white/70 flex-1 flex flex-col justify-center">
              <h3 className="font-heading font-extrabold text-xl text-slate-800 mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                Resume Highlights
              </h3>
              
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-600 font-medium">
                    Focused on multi-agent collaboration backend design.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-600 font-medium">
                    Skilled in setting up vector index pipelines (Supabase PGVector, Qdrant).
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-600 font-medium">
                    Solid programming skills: Python, C, TypeScript, and Go.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-600 font-medium">
                    Experienced in Dockerization, API routing, and continuous integration.
                  </span>
                </li>
              </ul>
            </div>

            {/* Downloader Button card */}
            <div className="clay-card p-6 border-white bg-white/70 flex flex-col items-center text-center">
              <h4 className="font-heading font-bold text-slate-800 text-sm mb-2">
                Need a physical copy?
              </h4>
              <p className="text-xs text-slate-500 mb-4 px-4">
                Download a text-based layout representing Sai's skills and full case study details.
              </p>
              <button
                onClick={handleDownload}
                className="flex items-center gap-2 py-3 px-6 text-xs font-bold clay-button-primary w-full justify-center"
              >
                <FileDown className="w-4 h-4" />
                Download Resume (TXT)
              </button>
              
              <p className="text-[10px] text-slate-400 mt-3 italic">
                * To use a PDF format, place your resume.pdf file in the /public folder.
              </p>
            </div>
          </div>

          {/* Right Block - Stylized Document Preview Mockup */}
          <div className="lg:col-span-7">
            <div className="clay-card p-8 border-white bg-white shadow-lg overflow-y-auto max-h-[500px] border-slate-100 flex flex-col justify-start text-left select-none relative group">
              {/* Overlay shadow to show scrollability */}
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent pointer-events-none group-hover:opacity-40 transition-opacity" />

              {/* Mock Document Header */}
              <div className="border-b border-slate-100 pb-5 mb-5 flex flex-col gap-1.5">
                <h3 className="font-heading font-extrabold text-2xl text-slate-900 leading-none">
                  {profileData.name}
                </h3>
                <p className="text-xs font-bold text-primary tracking-wider uppercase">
                  {profileData.title}
                </p>
                <p className="text-[10px] text-slate-400 font-medium">
                  {profileData.email} • {profileData.github}
                </p>
              </div>

              {/* Mock Sections */}
              <div className="space-y-5">
                {/* Summary */}
                <div>
                  <h4 className="font-heading font-extrabold text-xs uppercase tracking-wider text-slate-400 mb-2">
                    Professional Summary
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    {profileData.bio}
                  </p>
                </div>

                {/* Skills */}
                <div>
                  <h4 className="font-heading font-extrabold text-xs uppercase tracking-wider text-slate-400 mb-2">
                    Technical Expertise
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {skillsData.map(cat => (
                      <div key={cat.category} className="space-y-1">
                        <span className="block font-heading font-bold text-[10px] text-slate-800">
                          {cat.category}
                        </span>
                        <p className="text-[10px] text-slate-500 font-medium leading-normal">
                          {cat.items.join(', ')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Projects */}
                <div>
                  <h4 className="font-heading font-extrabold text-xs uppercase tracking-wider text-slate-400 mb-2">
                    Featured Work
                  </h4>
                  <div className="space-y-3">
                    {projectsData.slice(0, 3).map(p => (
                      <div key={p.id} className="border-l-2 border-primary/20 pl-3">
                        <div className="flex items-center justify-between">
                          <span className="font-heading font-bold text-xs text-slate-800">{p.title}</span>
                          <span className="text-[9px] font-bold text-slate-400">{p.status}</span>
                        </div>
                        <p className="text-[10px] text-slate-500 font-medium leading-relaxed mt-0.5">
                          {p.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
