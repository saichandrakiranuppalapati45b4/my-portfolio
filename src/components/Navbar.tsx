'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, Bot, Sparkles } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Resume', href: '#resume' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary z-[60] origin-left"
        style={{ scaleX }}
      />
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 py-4">
        <motion.div 
          initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
        className={`w-full max-w-6xl rounded-3xl transition-all duration-300 ${
          scrolled 
            ? 'clay-card py-3 px-6 md:px-8 border-white/80 bg-white/75 backdrop-blur-md shadow-lg' 
            : 'bg-transparent py-5 px-4 md:px-6 border-transparent'
        } flex items-center justify-between`}
      >
        <a href="#" className="flex items-center gap-2 font-heading font-extrabold text-xl text-primary tracking-tight">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          >
            <Bot className="w-6 h-6 text-primary" />
          </motion.div>
          <span>Sai<span className="text-secondary font-medium">Chandra</span></span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-medium text-sm text-slate-600 hover:text-primary transition-colors py-1 px-2 rounded-lg hover:bg-primary/5"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#assistant"
            className="flex items-center gap-1.5 font-bold text-xs py-2.5 px-4 clay-button-primary"
          >
            <Sparkles className="w-3.5 h-3.5" />
            AI Assistant
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-2xl bg-white border border-slate-100 shadow-sm text-slate-600 hover:text-primary active:scale-95 transition-all"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </motion.div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-4 right-4 z-40 clay-card bg-white/95 backdrop-blur-lg p-6 border-white flex flex-col gap-4 shadow-xl md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-semibold text-lg text-slate-700 hover:text-primary transition-colors py-2 border-b border-slate-50"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#assistant"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 font-bold text-sm py-3 px-5 clay-button-primary mt-2"
            >
              <Sparkles className="w-4 h-4" />
              AI Assistant
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  </>
  );
}
