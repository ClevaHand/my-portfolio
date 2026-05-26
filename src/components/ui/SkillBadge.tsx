'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface SkillBadgeProps {
  skill: string;
  index?: number;
}

export const SkillBadge: React.FC<SkillBadgeProps> = ({ skill, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <div className="skill-badge cursor-pointer group relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-glow to-accent-secondary opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
        <span className="relative z-10">{skill}</span>
      </div>
    </motion.div>
  );
};
