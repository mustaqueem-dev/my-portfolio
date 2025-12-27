'use client';

import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Twitter, ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="min-h-[80vh] py-20 relative flex flex-col justify-center items-center overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-4xl mx-auto px-6 text-center">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-5xl md:text-7xl font-orbitron font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-glow">
              LET&apos;S CONNECT
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
            Ready to build something amazing? Whether you have a project in mind or just want to say hi, my inbox is always open.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-16">
          
          {/* Email Button (Primary) */}
          <motion.a 
            href="mailto:mustaqueem.dev@gmail.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full font-bold text-white text-lg shadow-[0_0_30px_rgba(34,211,238,0.3)] overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Mail className="w-5 h-5" /> SAY HELLO
            </span>
            {/* Shine Effect */}
            <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 group-hover:left-[100%] transition-all duration-700 ease-in-out" />
          </motion.a>

          {/* Social Links (Secondary) */}
          <div className="flex gap-4">
            {[
              { icon: Github, href: "https://github.com/mustaqueem-dev", label: "GitHub" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/md-mustaqueem-2895813a3/", label: "LinkedIn" },
              { icon: Twitter, href: "https://x.com/mustaqueem_dev", label: "Twitter" }
            ].map((social, idx) => (
              <motion.a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, color: '#22d3ee' }}
                className="p-4 glass-card rounded-full border border-white/10 hover:border-cyan-400/50 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all"
                aria-label={social.label}
              >
                <social.icon className="w-6 h-6" />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Optional: Status Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          <span className="text-sm font-mono text-gray-300">Available for freelance & collaboration</span>
        </motion.div>

      </div>
    </section>
  );
}