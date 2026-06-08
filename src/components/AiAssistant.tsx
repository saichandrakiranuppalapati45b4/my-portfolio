'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
}

export default function AiAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Hello! I am Sai's RAG-based AI Portfolio Assistant. You can ask me any question about his experience, technical skills, projects (like AI Agent Room), and internship availability!"
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  const predefinedChips = [
    "Who is Sai?",
    "What projects has he built?",
    "What are his programming skills?",
    "Is he available for internships?",
  ];

  // Auto scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      sender: 'user',
      text: textToSend
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: textToSend })
      });
      const data = await res.json();
      
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        sender: 'assistant',
        text: data.response || "I didn't receive a valid answer. Please try again."
      };
      
      setMessages(prev => [...prev, assistantMessage]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        {
          id: crypto.randomUUID(),
          sender: 'assistant',
          text: "Oops, looks like the API endpoint is unavailable. Let me answer with my local fallback: Sai is an aspiring AI Engineer skilled in Python, TypeScript, and AI agents. He is actively seeking 2026/2027 internships!"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([
      {
        id: 'welcome',
        sender: 'assistant',
        text: "Hello! I am Sai's RAG-based AI Portfolio Assistant. You can ask me any question about his experience, technical skills, projects (like AI Agent Room), and internship availability!"
      }
    ]);
  };

  return (
    <section id="assistant" className="py-24 px-4 md:px-8 bg-slate-50/50 scroll-mt-16">
      <div className="w-full max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center mb-16 text-center">
          <div className="flex items-center gap-2 text-primary mb-3">
            <Sparkles className="w-4 h-4" />
            <span className="font-heading font-extrabold text-xs tracking-wider uppercase">Interactive Experience</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-slate-900">
            AI Portfolio Assistant
          </h2>
          <p className="text-xs text-slate-500 max-w-md mt-2 leading-relaxed">
            Test the RAG query retriever system by asking questions about Sai's career directly below.
          </p>
          <div className="w-12 h-1.5 bg-primary rounded-full mt-4" />
        </div>

        {/* Chat Terminal Box */}
        <div className="clay-card border-white bg-white/70 overflow-hidden shadow-xl flex flex-col h-[550px] relative">
          
          {/* Chat Terminal Header */}
          <div className="px-6 py-4 border-b border-slate-100/50 flex items-center justify-between bg-white/40">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/5">
                <Bot className="w-4.5 h-4.5 text-primary" />
              </div>
              <div>
                <span className="block font-heading font-extrabold text-sm text-slate-800 leading-tight">
                  Sai's Co-pilot
                </span>
                <span className="text-[10px] text-teal-600 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
                  RAG Core Online
                </span>
              </div>
            </div>

            <button
              onClick={handleReset}
              title="Reset Chat"
              className="p-2 rounded-xl bg-white border border-slate-100 hover:text-primary hover:border-primary/10 transition-all cursor-pointer active:scale-95"
            >
              <RefreshCw className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <AnimatePresence>
              {messages.map((msg) => {
                const isAssistant = msg.sender === 'assistant';

                return (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.88, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 140, damping: 15 }}
                    key={msg.id}
                    className={`flex gap-3 max-w-[85%] ${isAssistant ? 'self-start text-left' : 'self-end flex-row-reverse text-right ml-auto'}`}
                  >
                    {/* Avatar */}
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                      isAssistant 
                        ? 'bg-primary/10 border-primary/5 text-primary' 
                        : 'bg-secondary/10 border-secondary/5 text-secondary'
                    }`}>
                      {isAssistant ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                    </div>

                    {/* Balloon bubble */}
                    <div className={`p-4 rounded-2xl text-xs leading-relaxed font-medium ${
                      isAssistant 
                        ? 'bg-white text-slate-700 border border-slate-100/50 shadow-sm rounded-tl-none' 
                        : 'bg-primary text-white rounded-tr-none shadow-md'
                    }`}>
                      {msg.text}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {loading && (
              <div className="flex gap-3 max-w-[80%] self-start text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border bg-primary/10 border-primary/5 text-primary">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="p-4 rounded-2xl bg-white text-slate-700 border border-slate-100/50 shadow-sm rounded-tl-none flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            
            <div ref={chatEndRef} />
          </div>

          {/* Quick suggestions footer */}
          <div className="px-6 pb-2 pt-1.5 flex flex-wrap gap-2 justify-start items-center">
            {predefinedChips.map((chip) => (
              <motion.button
                key={chip}
                onClick={() => handleSend(chip)}
                disabled={loading}
                whileHover={{ scale: 1.05, y: -1 }}
                whileTap={{ scale: 0.95 }}
                className="py-1.5 px-3 rounded-full text-[10px] font-bold text-slate-500 bg-white border border-slate-100 shadow-[1px_2px_4px_rgba(0,0,0,0.01)] hover:border-primary/25 hover:text-primary transition-colors cursor-pointer disabled:opacity-50"
              >
                {chip}
              </motion.button>
            ))}
          </div>

          {/* Form Input Area */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
            className="p-4 border-t border-slate-100/50 bg-white/40 flex gap-3 items-center"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              placeholder="Ask me something about Sai's background..."
              className="flex-1 py-3 px-4 text-xs font-medium text-slate-700 bg-white border border-slate-100 rounded-2xl shadow-[inset_1px_2px_4px_rgba(0,0,0,0.01)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="p-3.5 rounded-xl bg-primary text-white hover:bg-primary-hover active:scale-95 transition-all disabled:opacity-50 shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>

      </div>
    </section>
  );
}
