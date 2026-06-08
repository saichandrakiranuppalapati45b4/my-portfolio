'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { profileData } from '@/data/portfolioData';
import { Sparkles, Trophy, Lightbulb, GraduationCap } from 'lucide-react';

function Counter({ value, duration = 2 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px 0px' });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = value;
      if (start === end) return;

      const totalMiliseconds = duration * 1000;
      const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);
      
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start >= end) {
          clearInterval(timer);
          setCount(end);
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [inView, value, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }
    }
  };

  return (
    <section id="about" className="py-24 px-4 md:px-8 bg-slate-50/20 scroll-mt-16">
      <div className="w-full max-w-5xl mx-auto">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center"
        >
          
          {/* Left Block - Story Card */}
          <motion.div variants={itemVariants} className="md:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-primary">
              <Sparkles className="w-5 h-5" />
              <span className="font-heading font-extrabold text-sm tracking-wider uppercase">My Journey</span>
            </div>
            
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-slate-900 leading-tight">
              Pioneering the next wave of <span className="text-secondary">agent-centric</span> software systems.
            </h2>
            
            <p className="text-slate-600 leading-relaxed">
              My engineering journey began with exploring compiler mechanics and kernel level scheduling in C. Discovering generative AI, vector retrieval, and prompt parsing structures changed my focus.
            </p>
            
            <p className="text-slate-600 leading-relaxed">
              I view AI not just as an analytical engine, but as an active software actor. I focus on building systems where LLMs interact with databases, trigger webhooks, and cooperate dynamically to deliver software products.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Lightbulb className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-slate-800">Agent Architectures</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Multi-agent loops and execution graphs.</p>
                </div>
              </div>
              
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                  <Trophy className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-slate-800">Advanced RAG Systems</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Vector query routing and semantic search.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Block - Interactive Stats */}
          <motion.div variants={itemVariants} className="md:col-span-5 grid grid-cols-1 gap-6">
            {/* Stat Card 1 */}
            <div className="clay-card p-6 flex items-center gap-5 border-white bg-white/70">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/10 shrink-0">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <div>
                <span className="block font-heading font-extrabold text-3xl text-slate-900 leading-none mb-1">
                  <Counter value={profileData.stats.projectsBuilt} />+
                </span>
                <span className="font-medium text-xs text-slate-400 uppercase tracking-wider">Projects Formulated</span>
              </div>
            </div>

            {/* Stat Card 2 */}
            <div className="clay-card p-6 flex items-center gap-5 border-white bg-white/70">
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center border border-secondary/10 shrink-0">
                <GraduationCap className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <span className="block font-heading font-extrabold text-3xl text-slate-900 leading-none mb-1">
                  <Counter value={profileData.stats.technologies} />+
                </span>
                <span className="font-medium text-xs text-slate-400 uppercase tracking-wider">Technologies Mastered</span>
              </div>
            </div>

            {/* Stat Card 3 */}
            <div className="clay-card p-6 flex items-center gap-5 border-white bg-white/70">
              <div className="w-14 h-14 rounded-2xl bg-slate-800/10 flex items-center justify-center border border-slate-800/10 shrink-0">
                <Trophy className="w-6 h-6 text-slate-700" />
              </div>
              <div>
                <span className="block font-heading font-extrabold text-3xl text-slate-900 leading-none mb-1">
                  <Counter value={profileData.stats.learningHours} duration={2.5} />+
                </span>
                <span className="font-medium text-xs text-slate-400 uppercase tracking-wider">Hours Learning & Coding</span>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
