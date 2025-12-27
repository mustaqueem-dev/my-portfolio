'use client';

import { motion } from 'framer-motion';
import { Rocket, Lightbulb, Code2, Globe, Database } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="min-h-screen py-20 relative flex items-center justify-center">
      <div className="max-w-7xl mx-auto px-6 w-full">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-6xl font-orbitron font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500 text-glow">
              ABOUT ME
            </span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full box-glow" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          
          {/* Card 1: The Journey */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="group relative glass-card p-8 rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-400/50 transition-colors duration-500"
          >
            {/* Holographic Overlay (Only visible on hover) */}
            <div className="absolute inset-0 holo-scan opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.3)]">
                  <Rocket size={32} />
                </div>
                <h3 className="text-3xl font-orbitron font-bold text-white">The Journey</h3>
              </div>
              
              <div className="space-y-4 text-gray-300 leading-relaxed font-light">
                <p>
                  My coding odyssey began with a curiosity for how the web works. What started as simple HTML tweaks evolved into a deep passion for the <strong className="text-cyan-400">MERN Stack</strong>.
                </p>
                <p>
                  I specialize in building scalable, high-performance applications. From crafting intuitive frontend interfaces with <strong className="text-white">React</strong> to architecting robust backends with <strong className="text-white">Node.js</strong>, I love every part of the development lifecycle.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 2: The Vision */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="group relative glass-card p-8 rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-colors duration-500"
          >
             {/* Holographic Overlay */}
             <div className="absolute inset-0 holo-scan opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500" />

            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                  <Lightbulb size={32} />
                </div>
                <h3 className="text-3xl font-orbitron font-bold text-white">The Vision</h3>
              </div>
              
              <div className="space-y-4 text-gray-300 leading-relaxed font-light">
                <p>
                  I believe code is more than just syntax; it&apos;s the language of <strong className="text-purple-400">innovation</strong>. My goal is to bridge the gap between complex backend logic and seamless user experiences.
                </p>
                <p>
                  I am constantly exploring new technologies—currently diving deep into <strong className="text-white">Next.js 14</strong> and <strong className="text-white">3D Web</strong>—to ensure the solutions I build are not just functional, but future-proof.
                </p>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Stats / Highlights Row */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: <Code2 />, label: "Frontend", text: "Pixel-perfect React", color: "text-cyan-400" },
            { icon: <Database />, label: "Backend", text: "Scalable Node APIs", color: "text-green-400" },
            { icon: <Globe />, label: "Full Stack", text: "End-to-End Solutions", color: "text-purple-400" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + (index * 0.1) }}
              whileHover={{ y: -5 }}
              className="glass-card p-6 rounded-xl border border-white/5 flex flex-col items-center text-center hover:bg-white/5 transition-all"
            >
              <div className={`mb-3 ${stat.color} p-2 rounded-full bg-white/5`}>
                {stat.icon}
              </div>
              <h4 className="font-orbitron font-bold text-lg mb-1">{stat.label}</h4>
              <p className="text-sm text-gray-400">{stat.text}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}