'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code, FileText } from 'lucide-react';
import Image from 'next/image';
import { profileData } from '@/data/portfolioData';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 md:px-8 overflow-hidden bg-slate-50/50">
      {/* Animated Claymorphic Floating Blobs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          animate={{ 
            y: [0, 15, -15, 0],
            x: [0, -10, 10, 0],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          className="absolute top-[20%] left-[10%] w-64 h-64 rounded-full bg-gradient-to-tr from-primary/10 to-primary/5 blur-xl opacity-60"
        />
        <motion.div 
          animate={{ 
            y: [0, -20, 20, 0],
            x: [0, 15, -15, 0],
            rotate: [0, -8, 8, 0]
          }}
          transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
          className="absolute bottom-[20%] right-[10%] w-80 h-80 rounded-full bg-gradient-to-tr from-secondary/15 to-secondary/5 blur-xl opacity-50"
        />
        <motion.div 
          animate={{ 
            y: [0, 10, -10, 0],
            x: [0, 10, -10, 0]
          }}
          transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1 }}
          className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-slate-100/40 blur-2xl opacity-40"
        />
      </div>

      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Text Content */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Dynamic Badge */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white border border-slate-100 shadow-[2px_4px_10px_rgba(0,87,189,0.04)] mb-6"
          >
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
            </span>
            <span className="text-xs font-bold tracking-wide text-primary uppercase">Open for Internships</span>
          </motion.div>

          {/* Headline */}
          <motion.h1 
            variants={itemVariants}
            className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl text-slate-900 leading-[1.15] tracking-tight mb-4"
          >
            Building <span className="text-primary">Intelligent</span> Systems, AI Agents, and the Future.
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            variants={itemVariants}
            className="font-medium text-lg md:text-xl text-slate-500 mb-8 max-w-xl"
          >
            {profileData.name} • {profileData.title}
          </motion.p>

          {/* CTAs */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap gap-4 w-full sm:w-auto"
          >
            <motion.a 
              href="#projects" 
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2 py-4 px-6 text-sm font-bold w-full sm:w-auto clay-button-primary"
            >
              <Code className="w-4 h-4" />
              View Projects
              <ArrowUpRight className="w-4 h-4 opacity-75" />
            </motion.a>
            <motion.a 
              href="#resume" 
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2 py-4 px-6 text-sm font-bold w-full sm:w-auto clay-button-white"
            >
              <FileText className="w-4 h-4" />
              Get Resume
            </motion.a>
            <motion.a 
              href="#contact" 
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center py-4 px-6 text-sm font-bold text-slate-600 hover:text-primary transition-colors w-full sm:w-auto"
            >
              Contact Me
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Visual Showcase Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-md aspect-square rounded-[36px] clay-card p-8 flex flex-col justify-between items-center text-center overflow-hidden border-white bg-white/60">
            {/* Embedded decorative grid layout */}
            <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,transparent)] -z-10 opacity-30" />
            
            {/* Profile Picture */}
            <motion.div
              animate={{ 
                scale: [1, 1.03, 0.98, 1],
                rotate: [0, 2, -2, 0]
              }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="w-36 h-36 rounded-3xl overflow-hidden flex items-center justify-center shadow-[inset_1px_1px_4px_rgba(255,255,255,0.8)] border border-primary/20 mt-4 relative bg-primary/5"
            >
              <Image 
                src="/sai-clay.png" 
                alt="Sai Chandra Kiran" 
                fill
                sizes="144px"
                className="object-cover"
                priority
              />
            </motion.div>

            {/* Profile Summary Bubble */}
            <div className="flex flex-col items-center">
              <h3 className="font-heading font-extrabold text-2xl text-slate-900 mb-1">
                Sai Chandra Kiran
              </h3>
              <p className="font-medium text-xs text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/10 mb-4">
                AI Agent Specialist
              </p>
              <p className="text-sm text-slate-500 leading-relaxed px-4">
                "I design software systems that can think, retrieve context, and execute workflows autonomously."
              </p>
            </div>

            {/* Interactive stats tag */}
            <div className="w-full grid grid-cols-3 gap-2 border-t border-slate-100/50 pt-4">
              <div>
                <span className="block font-heading font-extrabold text-xl text-primary">5+</span>
                <span className="text-[10px] uppercase font-bold text-slate-400">Projects</span>
              </div>
              <div className="border-x border-slate-100/50">
                <span className="block font-heading font-extrabold text-xl text-secondary">18+</span>
                <span className="text-[10px] uppercase font-bold text-slate-400">Techs</span>
              </div>
              <div>
                <span className="block font-heading font-extrabold text-xl text-slate-800">1.2K</span>
                <span className="text-[10px] uppercase font-bold text-slate-400">Hours</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
