'use client';

import { ArrowUp } from 'lucide-react';

export default function Footer() {
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-black/50 backdrop-blur-md pt-10 pb-6">
      {/* Neon Line Top */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50 shadow-[0_0_10px_#22d3ee]" />

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Copyright */}
        <div className="text-center md:text-left">
          <p className="font-orbitron text-white font-bold tracking-wider">
            MD MUSTAQUEEM
          </p>
          <p className="text-sm text-gray-500 mt-1">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        {/* Tech Badge */}
        <div className="text-sm text-gray-400 flex items-center gap-2">
          <span>Crafted with</span>
          <span className="text-red-500 animate-pulse">💙</span>
          <span>using Next.js & Three.js</span>
        </div>

        {/* Back to Top */}
        <button 
          onClick={scrollToTop}
          className="p-3 rounded-lg bg-white/5 border border-white/10 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-400 transition-all group"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>
    </footer>
  );
}