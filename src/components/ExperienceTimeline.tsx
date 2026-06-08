'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { timelineData } from '@/data/portfolioData';
import { Sparkles, Milestone } from 'lucide-react';

export default function ExperienceTimeline() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const lineVariants = {
    hidden: { scaleY: 0 },
    visible: {
      scaleY: 1,
      transition: { type: "spring" as const, stiffness: 45, damping: 15 }
    }
  };

  const itemVariants = (index: number) => ({
    hidden: { 
      opacity: 0, 
      x: index % 2 === 0 ? -60 : 60,
      y: 20
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { 
        type: "spring" as const,
        stiffness: 70,
        damping: 14,
        mass: 0.8
      }
    }
  });

  return (
    <section id="experience" className="py-24 px-4 md:px-8 bg-slate-50/20 overflow-hidden scroll-mt-16">
      <div className="w-full max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center mb-20 text-center">
          <div className="flex items-center gap-2 text-primary mb-3">
            <Milestone className="w-4 h-4" />
            <span className="font-heading font-extrabold text-xs tracking-wider uppercase">My Progression</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-slate-900">
            Journey & Roadmap
          </h2>
          <div className="w-12 h-1.5 bg-primary rounded-full mt-4" />
        </div>

        {/* Timeline Container */}
        <div className="relative">
          
          {/* Central Vertical Line (hidden on small screen) */}
          <motion.div 
            variants={lineVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-slate-200 origin-top hidden md:block"
          />

          {/* Timeline Items */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-12 md:space-y-16"
          >
            {timelineData.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div key={item.year} className="flex flex-col md:flex-row items-center relative w-full">
                  
                  {/* Left Side spacer/content */}
                  <div className={`w-full md:w-1/2 flex ${isEven ? 'md:justify-end' : 'md:justify-start md:order-2'} justify-center px-4`}>
                    <motion.div 
                      variants={itemVariants(index)}
                      className={`w-full max-w-md clay-card p-6 border-white bg-white/75 relative ${isEven ? 'text-left md:text-right' : 'text-left'}`}
                    >
                      {/* Year badge floating */}
                      <span className={`inline-block font-heading font-extrabold text-sm py-1.5 px-3 rounded-full mb-3 ${
                        index === 1 
                          ? 'bg-secondary/10 text-secondary border border-secondary/10'
                          : 'bg-primary/10 text-primary border border-primary/10'
                      }`}>
                        {item.year}
                      </span>
                      
                      <h3 className="font-heading font-extrabold text-lg text-slate-900 mb-2">
                        {item.title}
                      </h3>
                      
                      <p className="text-sm text-slate-500 leading-relaxed">
                        {item.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Node Dot (Centered) */}
                  <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-full bg-white border-4 border-slate-100 shadow-sm z-10 hidden md:flex">
                    <div className={`w-3.5 h-3.5 rounded-full ${
                      index === 1 ? 'bg-secondary animate-pulse' : 'bg-primary'
                    }`} />
                  </div>

                  {/* Right Side spacer */}
                  <div className="w-full md:w-1/2 hidden md:block" />
                </div>
              );
            })}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
