'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProjectCard } from '@/components/ui/ProjectCard';

export const Projects: React.FC = () => {
  const projects = [
    {
      title: 'SwiftShip',
      description:
        'Enterprise-grade microservices platform for real-time logistics optimization. Handles 10,000+ concurrent shipment requests with sub-100ms latency.',
      technologies: ['Go', 'gRPC', 'Docker', 'PostgreSQL', 'Redis', 'Kubernetes'],
      link: 'https://swiftship.dev',
      github: 'https://github.com',
    },
    {
      title: 'NexaLearn',
      description:
        'Cross-platform e-learning application serving 50,000+ active learners. Features real-time progress tracking, interactive quizzes, and adaptive learning paths.',
      technologies: ['React Native', 'Node.js', 'MongoDB', 'Firebase', 'TypeScript'],
      link: 'https://nexalearn.app',
      github: 'https://github.com',
    },
    {
      title: 'Voidscape',
      description:
        'Immersive 3D indie game featuring procedurally generated environments. Won "Best Indie Game" at Virtual Game Festival 2024.',
      technologies: ['Unity', 'C#', 'Blender', 'Wwise', 'ProBuilder'],
      link: 'https://voidscape.itch.io',
      github: 'https://github.com',
    },
    {
      title: 'CloudPilot',
      description:
        'Comprehensive cloud infrastructure automation dashboard for AWS and GCP. Reduces deployment time by 70% and infrastructure costs by 40%.',
      technologies: ['Python', 'React', 'AWS', 'Kubernetes', 'Terraform'],
      link: 'https://cloudpilot.dev',
      github: 'https://github.com',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <section id="projects" className="section-container relative">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-b from-cyan-glow/5 via-transparent to-transparent"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <SectionHeader
          title="Featured Projects"
          subtitle="A selection of my recent work demonstrating expertise across the full stack."
          alignment="center"
        />
      </motion.div>

      {/* Projects grid */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12"
      >
        {projects.map((project, idx) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            technologies={project.technologies}
            link={project.link}
            github={project.github}
            index={idx}
          />
        ))}
      </motion.div>

      {/* Call to action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-16 text-center"
      >
        <p className="text-dark-400 mb-4">Want to see more?</p>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-cyan-glow hover:text-cyan-bright font-semibold transition-colors group"
        >
          View all projects on GitHub
          <motion.span
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="ml-2"
          >
            →
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
};
