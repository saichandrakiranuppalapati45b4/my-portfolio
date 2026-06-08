'use client';

import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, User, Building, AlertCircle } from 'lucide-react';
import { submitContact } from '@/lib/supabase';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    setStatus('idle');
    setErrorMessage('');

    try {
      await submitContact({
        name,
        email,
        company: company || undefined,
        message
      });
      
      setStatus('success');
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
    } catch (err: any) {
      console.error(err);
      setStatus('error');
      setErrorMessage(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-8 bg-slate-50/50 scroll-mt-16">
      <div className="w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        
        {/* Left Info Column */}
        <div className="md:col-span-5 flex flex-col justify-center space-y-6 text-left">
          <div className="flex items-center gap-2 text-primary">
            <Mail className="w-5 h-5" />
            <span className="font-heading font-extrabold text-sm tracking-wider uppercase">Contact Me</span>
          </div>
          
          <h2 className="font-heading font-extrabold text-3xl text-slate-900 leading-tight">
            Let's start a <span className="text-primary">conversation</span> about building smart tools.
          </h2>
          
          <p className="text-sm text-slate-500 leading-relaxed">
            Interested in hiring me for an internship, collaborating on open source agent code, or discussing AI engineering ideas? Drop a message!
          </p>

          <div className="border-t border-slate-100 pt-6 space-y-3">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Direct Inbox</div>
            <a 
              href="mailto:sai.chandrakiran.uppalapati@gmail.com"
              className="font-heading font-extrabold text-sm text-primary hover:text-primary-hover transition-colors"
            >
              sai.chandrakiran.uppalapati@gmail.com
            </a>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="md:col-span-7">
          <div className="clay-card p-8 border-white bg-white/75 relative">
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Name Field */}
              <div className="space-y-1.5 text-left">
                <label htmlFor="form-name" className="block text-xs font-extrabold text-slate-500 uppercase tracking-wider">
                  Your Name <span className="text-primary">*</span>
                </label>
                <div className="relative">
                  <input
                    id="form-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full py-3 pl-10 pr-4 text-xs font-medium text-slate-700 clay-input"
                  />
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Email Field */}
              <div className="space-y-1.5 text-left">
                <label htmlFor="form-email" className="block text-xs font-extrabold text-slate-500 uppercase tracking-wider">
                  Email Address <span className="text-primary">*</span>
                </label>
                <div className="relative">
                  <input
                    id="form-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@company.com"
                    className="w-full py-3 pl-10 pr-4 text-xs font-medium text-slate-700 clay-input"
                  />
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Company Field */}
              <div className="space-y-1.5 text-left">
                <label htmlFor="form-company" className="block text-xs font-extrabold text-slate-500 uppercase tracking-wider">
                  Company / Organization
                </label>
                <div className="relative">
                  <input
                    id="form-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Startup Inc."
                    className="w-full py-3 pl-10 pr-4 text-xs font-medium text-slate-700 clay-input"
                  />
                  <Building className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Message Field */}
              <div className="space-y-1.5 text-left">
                <label htmlFor="form-message" className="block text-xs font-extrabold text-slate-500 uppercase tracking-wider">
                  Message <span className="text-primary">*</span>
                </label>
                <textarea
                  id="form-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project or inquiry..."
                  className="w-full p-4 text-xs font-medium text-slate-700 clay-input resize-none"
                />
              </div>

              {/* Status Message Display */}
              {status === 'success' && (
                <div className="flex items-center gap-2 text-xs font-bold text-teal-600 bg-teal-50 border border-teal-100 p-3.5 rounded-2xl">
                  <CheckCircle2 className="w-4.5 h-4.5" />
                  <span>Your message has been sent successfully. I will get back to you soon!</span>
                </div>
              )}
              
              {status === 'error' && (
                <div className="flex items-center gap-2 text-xs font-bold text-rose-600 bg-rose-50 border border-rose-100 p-3.5 rounded-2xl">
                  <AlertCircle className="w-4.5 h-4.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 py-3.5 px-6 text-xs font-bold clay-button-primary w-full disabled:opacity-50"
              >
                {loading ? 'Submitting...' : 'Send Message'}
                <Send className="w-3.5 h-3.5" />
              </button>

            </form>
          </div>
        </div>

      </div>
    </section>
  );
}
