'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { GlowButton } from '@/components/ui/GlowButton';
import { AnimatedText } from '@/components/ui/AnimatedText';

export const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const roles = [
    'Full-Stack Developer',
    'Mobile App Engineer',
    'Game Developer',
    'Cloud Architect',
  ];

  // Floating tech icons
  const floatingTechs = [
    { label: 'Go', angle: 0 },
    { label: 'Python', angle: 60 },
    { label: 'React', angle: 120 },
    { label: 'Node.js', angle: 180 },
    { label: 'TypeScript', angle: 240 },
    { label: 'AWS', angle: 300 },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-950 to-dark-950 -z-10" />

      {/* Animated background grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ duration: 1 }}
        className="absolute inset-0 bg-grid-pattern -z-10"
      />

      {/* Animated gradient blur circles */}
      <motion.div
        animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-glow/10 rounded-full blur-3xl -z-10"
      />
      <motion.div
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 25, repeat: Infinity }}
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-secondary/5 rounded-full blur-3xl -z-10"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative">
        {/* Floating tech icons orbit */}
        <div className="absolute inset-0 hidden lg:block">
          {floatingTechs.map((tech, idx) => {
            const rad = (tech.angle * Math.PI) / 180;
            const x = Math.cos(rad) * 200;
            const y = Math.sin(rad) * 200;

            return (
              <motion.div
                key={tech.label}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 0.6, scale: 1, x, y }}
                transition={{
                  delay: idx * 0.1,
                  type: 'spring',
                  stiffness: 100,
                }}
                className="absolute top-1/2 left-1/2 text-sm font-mono text-cyan-glow/40 whitespace-nowrap pointer-events-none"
              >
                &lt;{tech.label} /&gt;
              </motion.div>
            );
          })}
        </div>

        {/* Main content */}
        <div className="flex flex-col items-center text-center gap-8">
          {/* Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-2"
          >
            <motion.p className="text-cyan-glow font-mono text-sm tracking-widest uppercase">
              Welcome to my portfolio
            </motion.p>
          </motion.div>

          {/* Main heading with typewriter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-4"
          >
            <h1 className="heading-1 text-white">
              Hi, I'm <span className="text-gradient">Joseph.</span>
            </h1>

            {/* Animated roles */}
            <motion.div className="relative h-20 flex items-center justify-center">
              <motion.div
                key={roles[0]}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-cyan-glow text-shadow-glow"
              >
                {roles[0]}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg sm:text-xl text-dark-300 max-w-2xl leading-relaxed"
          >
            Crafting world-class web applications, mobile experiences, and game systems. Specialized in building scalable
            cloud-native solutions with Go, Python, and React.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <GlowButton
              variant="primary"
              onClick={() =>
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              See My Work
            </GlowButton>
            <GlowButton
              variant="outline"
              onClick={() => {
                const cvUrl = process.env.NEXT_PUBLIC_CV_URL;
                if (cvUrl) {
                  const link = document.createElement('a');
                  link.href = cvUrl;
                  link.download = 'Joseph_Otokpa_CV.pdf';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                } else {
                  alert('CV download link not configured');
                }
              }}
            >
              Download CV
            </GlowButton>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-cyan-glow"
            >
              <ChevronDown size={24} />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
