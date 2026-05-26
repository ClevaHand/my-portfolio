'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SkillBadge } from '@/components/ui/SkillBadge';

export const Skills: React.FC = () => {
  const skillsData = {
    languages: ['Go', 'Python', 'JavaScript', 'TypeScript', 'Java', 'HTML/CSS'],
    frameworks: ['React', 'Next.js', 'Node.js', 'Express', 'Django', 'FastAPI', 'Gin', 'Echo', 'Spring Boot'],
    cloudDevOps: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Linux', 'Terraform'],
    gameDev: ['Unity', 'Godot', 'C#', 'Blender'],
    databases: ['PostgreSQL', 'MongoDB', 'Redis', 'Firebase', 'DynamoDB'],
    tools: ['Git', 'VS Code', 'Webpack', 'Figma', 'Postman', 'Jira', 'Docker Compose'],
  };

  const categoryColors: Record<string, string> = {
    languages: 'cyan-glow',
    frameworks: 'accent-secondary',
    cloudDevOps: 'cyan-glow',
    gameDev: 'accent-secondary',
    databases: 'cyan-glow',
    tools: 'accent-secondary',
  };

  const categoryLabels = {
    languages: 'Languages',
    frameworks: 'Frameworks & Libraries',
    cloudDevOps: 'Cloud & DevOps',
    gameDev: 'Game Development',
    databases: 'Databases',
    tools: 'Tools & Platforms',
  };

  return (
    <section id="skills" className="section-container relative">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-1/4 left-0 w-80 h-80 bg-cyan-glow/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, -30, 0], x: [0, -20, 0] }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-1/4 right-0 w-80 h-80 bg-accent-secondary/5 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <SectionHeader title="Skills & Expertise" alignment="center" />
      </motion.div>

      {/* Skills grid */}
      <div className="mt-16 space-y-12">
        {Object.entries(skillsData).map((entry, categoryIdx) => {
          const [key, skills] = entry as [string, string[]];
          const label = categoryLabels[key as keyof typeof categoryLabels];

          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIdx * 0.1 }}
              className="space-y-4"
            >
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: categoryIdx * 0.1 + 0.1 }}
                className="text-lg font-display font-semibold text-cyan-glow"
              >
                {label}
              </motion.h3>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: categoryIdx * 0.1 + 0.2 }}
                className="flex flex-wrap gap-3"
              >
                {skills.map((skill, idx) => (
                  <SkillBadge key={skill} skill={skill} index={idx} />
                ))}
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Animated decorative element */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mt-16 flex justify-center"
      >
        <div className="w-16 h-16 rounded-full border border-cyan-glow/20 flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="w-12 h-12 rounded-full border-2 border-transparent border-t-cyan-glow border-r-accent-secondary"
          />
        </div>
      </motion.div>
    </section>
  );
};
