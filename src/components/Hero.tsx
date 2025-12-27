'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';


export default function Hero() {
  return (
    <section className="h-screen w-full flex flex-col justify-center items-center relative overflow-hidden">
      
      {/* Background Glow Blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[100px] -z-10" />

      <div className="z-10 text-center px-4">
        
        {/* Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-2 mb-6 border border-cyan-500/50 rounded-full bg-cyan-500/10 backdrop-blur-md"
        >
          <span className="text-cyan-400 font-mono text-sm tracking-widest">⚡ FULL STACK DEVELOPER</span>
        </motion.div>

        {/* Name */}
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-orbitron text-5xl md:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 mb-6 text-glow"
        >
          MD MUSTAQUEEM
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-gray-300 text-lg md:text-2xl max-w-2xl mx-auto mb-10 font-light"
        >
          Building the <span className="text-cyan-400 font-semibold">Future</span> of the Web with MERN Stack
        </motion.p>

        {/* Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col md:flex-row gap-4 justify-center items-center"
        >
          <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-bold text-white hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(34,211,238,0.4)]">
           <Link href="#projects">VIEW PROJECTS</Link>
          </button>
          
          <button className="px-8 py-4 border border-white/20 hover:border-cyan-400/50 rounded-lg font-bold text-white glass-card hover:bg-white/10 transition-all duration-300 flex items-center gap-2">
            <Mail className="w-5 h-5" /> <Link href="#contact">CONTACT ME</Link>
          </button>
        </motion.div>

        {/* Social Icons */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 flex gap-6 justify-center"
        >
          {[Github, Linkedin].map((Icon, index) => (
            <div key={index} className="p-3 glass-card rounded-full hover:text-cyan-400 hover:scale-110 cursor-pointer transition-all duration-300 border border-white/5 hover:border-cyan-500/50">
              <Icon className="w-6 h-6" />
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}