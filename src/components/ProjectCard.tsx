'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import React from 'react';

interface ProjectProps {
  project: {
    title: string;
    description: string;
    tech: string[];
    links: { demo: string; code: string };
    color: string;
  };
}

export default function ProjectCard({ project }: ProjectProps) {
  // Motion values for mouse position
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth out the mouse movement using a spring physics
  const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

  // Map mouse position to rotation degrees
  // If mouse is on left, rotate Y negative. If on top, rotate X positive.
  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-15deg", "15deg"]);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    // Calculate normalized position (-0.5 to 0.5)
    const xPct = (clientX - left) / width - 0.5;
    const yPct = (clientY - top) / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[400px] rounded-xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/10 p-6 group cursor-pointer"
    >
      {/* Neon Glow Effect on Hover */}
      <div 
        className={`absolute inset-0 rounded-xl bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl -z-10`} 
      />

      <div style={{ transform: "translateZ(50px)" }} className="h-full flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${project.color} flex items-center justify-center shadow-lg`}>
            <span className="text-xl font-bold text-white">
               {project.title.charAt(0)}
            </span>
          </div>
          <div className="flex gap-3">
            <a href={project.links.code} target="_blank" className="p-2 rounded-full bg-white/5 hover:bg-white/20 hover:text-cyan-400 transition-colors">
              <Github size={20} />
            </a>
            <a href={project.links.demo} target="_blank" className="p-2 rounded-full bg-white/5 hover:bg-white/20 hover:text-cyan-400 transition-colors">
              <ExternalLink size={20} />
            </a>
          </div>
        </div>

        {/* Content */}
        <h3 className="text-2xl font-orbitron font-bold mb-2 text-white group-hover:text-cyan-400 transition-colors">
          {project.title}
        </h3>
        
        <p className="text-gray-400 text-sm mb-6 flex-grow">
          {project.description}
        </p>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tech.map((tech, i) => (
            <span 
              key={i} 
              className="px-3 py-1 text-xs font-mono rounded-full border border-white/10 bg-white/5 text-cyan-200/80"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}