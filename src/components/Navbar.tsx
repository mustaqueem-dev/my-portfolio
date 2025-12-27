'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Terminal } from 'lucide-react'; // 1. Import the icon

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* LOGO SECTION */}
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          {/* Terminal Icon with Glow Effect */}
          <div className="p-1.5 rounded-lg bg-white/5 border border-white/10 group-hover:border-cyan-400/50 group-hover:shadow-[0_0_10px_rgba(34,211,238,0.3)] transition-all duration-300">
            <Terminal className="w-5 h-5 text-cyan-400" />
          </div>

          {/* Text Brand */}
          <div className="font-orbitron text-xl font-bold tracking-wider text-white">
            <span className="text-cyan-400">&lt;</span>
            mustaqueem_dev
            <span className="text-cyan-400">/&gt;</span>
          </div>
        </Link>
        
        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-8 font-mono text-sm text-gray-300">
          {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
            <Link key={item} href={`#${item.toLowerCase()}`} className="hover:text-cyan-400 hover:shadow-[0_2px_0_0_#22d3ee] transition-all pb-1">
              {item}
            </Link>
          ))}
        </div>

      </div>
    </nav>
  );
}