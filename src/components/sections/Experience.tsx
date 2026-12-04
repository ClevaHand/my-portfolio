'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui/SectionHeader';

export const Experience: React.FC = () => {
  const experiences = [
    {
      title: 'Full-Stack Developer',
      company: 'Arete Cloud Pixel',
      date: '2026 – Present',
      points: [
        'Architected microservices infrastructure across Python, JavaScript services',
        'A part of 5 engineers in designing cloud-native solutions on AWS, reducing infrastructure costs by 40%',
      ],
    },
    {
      title: 'Full-Stack Developer',
      company: 'DigitalForge Studios',
      date: '2026 – 2026',
      points: [
        'Built and deployed 1+ production applications using React, Next.js, and Node.js for 5+ enterprise clients',
        'Implemented CI/CD pipelines and Kubernetes deployments, reducing deployment time by 80%',
      ],
    },
    {
      title: 'Junior Developer',
      company: 'ScholarTech Solutions',
      date: '2026 – 2026',
      points: [
        'Developed mobile applications with React Native, reaching 50,000+ downloads on iOS and Android',
        'Contributed to backend services using Python Django and PostgreSQL with focus on database optimization',
      ],
    },
    {
      title: 'Junior Game Developer',
      company: 'Genesis Game',
      date: '2026 – 2026',
      points: [
        'Developed game mechanics and systems in Godot',
        'Optimized game performance achieving 60 FPS on mid-range devices through profiling and rendering optimization',
      ],
    },
  ];

  const timelineVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: (idx: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: idx * 0.15,
        duration: 0.6,
      },
    }),
  };

  return (
    <section id="experience" className="section-container relative">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{ x: [0, 20, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute left-0 top-1/2 w-96 h-96 bg-accent-secondary/5 rounded-full blur-3xl -translate-y-1/2"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <SectionHeader title="Experience" />
      </motion.div>

      {/* Timeline */}
      <div className="mt-12 space-y-0 relative">
        {/* Timeline line */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-glow via-cyan-glow/30 to-transparent md:transform md:-translate-x-1/2"
        />

        {experiences.map((exp, idx) => (
          <motion.div
            key={`${exp.company}-${idx}`}
            custom={idx}
            variants={timelineVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className={`grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 relative ${idx % 2 === 0 ? '' : 'md:flex-row-reverse'
              }`}
          >
            {/* Timeline dot */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 + 0.3 }}
              className="absolute left-0 md:left-1/2 top-8 w-4 h-4 bg-cyan-glow rounded-full border-4 border-dark-950 transform -translate-x-1/2 shadow-glow z-10"
            />

            {/* Content */}
            <div className={idx % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 + 0.2 }}
                className="space-y-3"
              >
                <div>
                  <h3 className="text-xl font-display font-semibold text-white">{exp.title}</h3>
                  <p className="text-cyan-glow font-mono text-sm">{exp.company}</p>
                </div>

                <p className="text-dark-400 text-sm font-mono">{exp.date}</p>

                <ul className="space-y-2">
                  {exp.points.map((point, pidx) => (
                    <motion.li
                      key={pidx}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.15 + 0.3 + pidx * 0.1 }}
                      className="text-dark-300 text-sm leading-relaxed flex gap-3"
                    >
                      <span className="text-cyan-glow mt-1">▸</span>
                      <span>{point}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
