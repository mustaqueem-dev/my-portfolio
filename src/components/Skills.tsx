'use client';

import { motion } from 'framer-motion';
import { skillsData } from '@/src/data/skills';

// Animation Variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 },
    },
};

export default function Skills() {
    return (
        <section id="skills" className="min-h-screen py-20 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-16"
                >
                    <h2 className="text-4xl md:text-6xl font-orbitron font-bold mb-4">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-cyan-400 text-glow">
                            TECH ARSENAL
                        </span>
                    </h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-neon-green to-cyan-400 rounded-full box-glow" />
                </motion.div>

                {/* Grid of Categories */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {skillsData.map((category, idx) => (
                        <motion.div
                            key={idx}
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            className="glass-card rounded-2xl p-8 border border-white/10 relative overflow-hidden group"
                        >
                            {/* Background Gradient Blob */}
                            <div className="absolute -right-10 -top-10 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl group-hover:bg-cyan-500/20 transition-all duration-500" />

                            {/* Category Title */}
                            <div className="flex items-center gap-4 mb-8">
                                <span className="text-4xl">{category.icon}</span>
                                <h3 className="text-2xl font-orbitron font-bold text-gray-100">
                                    {category.category}
                                </h3>
                            </div>

                            {/* Skills Grid (Pills) */}
                            {/* Skills Grid (Pills) */}
                            <div className="flex flex-wrap gap-3">
                                {category.skills.map((skill, sIdx) => (
                                    <motion.div
                                        key={sIdx}
                                        variants={itemVariants}
                                        whileHover={{
                                            scale: 1.05,
                                            y: -5,
                                            boxShadow: `0 0 15px ${skill.color}40`, // Uses the skill's specific color for glow
                                            borderColor: skill.color
                                        }}
                                        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 cursor-default transition-all duration-300 group/skill"
                                    >
                                        {/* Render the Icon Component */}
                                        <skill.icon
                                            className="text-2xl transition-colors duration-300 group-hover/skill:text-white"
                                            style={{ color: skill.color }} // Default color
                                        />
                                        <span className="font-mono text-sm text-gray-200 group-hover/skill:text-white">
                                            {skill.name}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}