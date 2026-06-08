'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { skillsData } from '@/data/portfolioData';
import { Code2, Layout, Server, Brain, Database, Cpu, Sparkles } from 'lucide-react';

const categoryIcons: Record<string, React.ReactNode> = {
  "Programming": <Code2 className="w-5 h-5 text-primary" />,
  "Frontend": <Layout className="w-5 h-5 text-secondary" />,
  "Backend": <Server className="w-5 h-5 text-teal-600" />,
  "AI & ML": <Brain className="w-5 h-5 text-purple-600" />,
  "Databases": <Database className="w-5 h-5 text-amber-600" />,
  "DevOps": <Cpu className="w-5 h-5 text-rose-600" />,
};

const categoryBorders: Record<string, string> = {
  "Programming": "border-primary/20 bg-primary/5",
  "Frontend": "border-secondary/20 bg-secondary/5",
  "Backend": "border-teal-500/20 bg-teal-500/5",
  "AI & ML": "border-purple-500/20 bg-purple-500/5",
  "Databases": "border-amber-500/20 bg-amber-500/5",
  "DevOps": "border-rose-500/20 bg-rose-500/5",
};

export default function SkillsList() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 15 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }
    }
  };

  return (
    <section id="skills" className="py-24 px-4 md:px-8 bg-slate-50/50 scroll-mt-16">
      <div className="w-full max-w-6xl mx-auto text-center">
        
        {/* Section Title */}
        <div className="flex flex-col items-center justify-center mb-16">
          <div className="flex items-center gap-2 text-primary mb-3">
            <Sparkles className="w-4 h-4" />
            <span className="font-heading font-extrabold text-xs tracking-wider uppercase">Capability Matrix</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-slate-900">
            Technical Skillset
          </h2>
          <div className="w-12 h-1.5 bg-primary rounded-full mt-4" />
        </div>

        {/* Skills Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillsData.map((category) => (
            <motion.div 
              key={category.category}
              variants={cardVariants}
              className="clay-card p-6 flex flex-col items-start text-left border-white bg-white/75"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6 w-full">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${categoryBorders[category.category] || 'border-slate-200'}`}>
                  {categoryIcons[category.category] || <Code2 className="w-5 h-5" />}
                </div>
                <h3 className="font-heading font-extrabold text-lg text-slate-800">
                  {category.category}
                </h3>
              </div>

              {/* Skills Tags List */}
              <div className="flex flex-wrap gap-2.5 w-full">
                {category.items.map((skill) => (
                  <motion.div
                    key={skill}
                    whileHover={{ scale: 1.08, y: -3, transition: { type: "spring", stiffness: 400, damping: 15 } }}
                    whileTap={{ scale: 0.95 }}
                    className="py-2 px-3.5 rounded-xl text-xs font-bold text-slate-700 bg-white border border-slate-100 shadow-[1px_2px_4px_rgba(0,0,0,0.02)] cursor-default hover:border-primary/20 hover:text-primary hover:shadow-[1px_4px_8px_rgba(0,87,189,0.06)]"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
