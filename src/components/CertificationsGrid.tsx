'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { certificationsData } from '@/data/portfolioData';
import { Search, Sparkles, Award, ArrowUpRight } from 'lucide-react';

export default function CertificationsGrid() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | 'AI' | 'Cloud' | 'Development' | 'Security'>('All');

  const categories: ('All' | 'AI' | 'Cloud' | 'Development' | 'Security')[] = [
    'All', 'AI', 'Cloud', 'Development', 'Security'
  ];

  const filteredCerts = certificationsData.filter(cert => {
    const matchesCategory = activeCategory === 'All' || cert.category === activeCategory;
    const matchesSearch = cert.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          cert.issuer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="certifications" className="py-24 px-4 md:px-8 bg-slate-50/50 scroll-mt-16">
      <div className="w-full max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center mb-16 text-center">
          <div className="flex items-center gap-2 text-primary mb-3">
            <Award className="w-4 h-4" />
            <span className="font-heading font-extrabold text-xs tracking-wider uppercase">Credentials</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-slate-900">
            Certifications & Badges
          </h2>
          <div className="w-12 h-1.5 bg-primary rounded-full mt-4" />
        </div>

        {/* Controls Container (Search + Filter Tabs) */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-12 w-full">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white border border-slate-100 shadow-[1px_2px_6px_rgba(0,0,0,0.02)] w-full md:w-auto overflow-x-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`py-2 px-4 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-slate-500 hover:text-primary hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search credentials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-3 pl-10 pr-4 text-xs font-medium text-slate-700 bg-white border border-slate-100 rounded-2xl shadow-[inset_1px_2px_4px_rgba(0,0,0,0.02)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Credentials Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredCerts.map(cert => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={cert.id}
                className="clay-card p-6 flex items-start gap-4 border-white bg-white/75"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/5 shrink-0">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-extrabold tracking-wider uppercase text-slate-400">
                      {cert.category}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">
                      {cert.date}
                    </span>
                  </div>
                  
                  <h3 className="font-heading font-extrabold text-sm text-slate-800 leading-snug mb-1 truncate">
                    {cert.title}
                  </h3>
                  
                  <p className="text-xs text-slate-500 font-medium mb-3">
                    {cert.issuer}
                  </p>

                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-extrabold text-primary hover:text-primary-hover transition-colors"
                    >
                      Verify Credential
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-[10px] font-bold text-slate-400 italic">
                      Internal Badge / In-Progress
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredCerts.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-12 text-center text-slate-400 text-sm italic"
            >
              No matching certifications found. Try adjusting your query or category filter!
            </motion.div>
          )}
        </motion.div>

      </div>
    </section>
  );
}
