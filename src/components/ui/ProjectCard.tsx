'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  link?: string;
  github?: string;
  index?: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  technologies,
  link,
  github,
  index = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="project-card"
    >
      <div className="flex flex-col h-full gap-4">
        <div>
          <h3 className="heading-3 text-white mb-2">{title}</h3>
          <p className="text-dark-300 text-sm leading-relaxed">{description}</p>
        </div>

        <div className="flex flex-wrap gap-2 mt-auto">
          {technologies.map((tech, idx) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + idx * 0.05 }}
              className="text-xs px-3 py-1 bg-dark-800/50 border border-dark-700 rounded-full text-cyan-glow font-mono"
            >
              {tech}
            </motion.span>
          ))}
        </div>

        <div className="flex gap-3 pt-4 border-t border-dark-700">
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-cyan-glow hover:text-cyan-bright transition-smooth text-sm font-semibold"
            >
              <ExternalLink size={16} />
              View Project
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-dark-300 hover:text-cyan-glow transition-smooth text-sm font-semibold"
            >
              <Github size={16} />
              Code
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};
