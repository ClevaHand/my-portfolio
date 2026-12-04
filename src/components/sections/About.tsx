'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui/SectionHeader';

export const About: React.FC = () => {
  const stats = [
    { label: 'Years Experience', value: '1+' },
    { label: 'Projects Shipped', value: '2+' },
    { label: 'Tech Stacks', value: '5+' },
    { label: 'Domains Understood', value: '3' },
  ];

  return (
    <section id="about" className="section-container relative">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-0 right-0 w-64 h-64 bg-accent-secondary/5 rounded-full blur-3xl"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Bio text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <SectionHeader title="About Me" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <p className="text-dark-300 text-lg leading-relaxed">
              I'm a passionate full-stack developer with a relentless drive to build exceptional software. With expertise
              spanning web, mobile, and game development, I thrive at the intersection of technology and creativity.
            </p>

            <p className="text-dark-300 text-lg leading-relaxed">
              My journey in tech has been defined by continuous learning and a commitment to code quality. I specialize in
              architecting scalable systems, optimizing cloud infrastructure, and delivering delightful user experiences
              that users love.
            </p>

            <p className="text-dark-300 text-lg leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or
              architecting the next big idea. I'm always eager to tackle challenging problems and collaborate with
              talented teams.
            </p>
          </motion.div>
        </motion.div>

        {/* Right: Stats grid */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 gap-6"
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass rounded-xl p-8 border border-cyan-glow/20 hover:border-cyan-glow transition-smooth group cursor-pointer"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <motion.div className="heading-2 text-cyan-glow mb-2">
                  {stat.value}
                </motion.div>
                <p className="text-dark-400 text-sm font-display">{stat.label}</p>
              </motion.div>

              {/* Animated border effect on hover */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-glow to-accent-secondary opacity-0 group-hover:opacity-5 transition-opacity duration-300 -z-10" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Decorative line */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: '100%' }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
        className="mt-16 h-px bg-gradient-to-r from-transparent via-cyan-glow/30 to-transparent"
      />
    </section>
  );
};
