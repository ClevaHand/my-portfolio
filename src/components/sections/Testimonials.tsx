'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';

interface Testimonial {
  quote: string;
  author: string;
  title: string;
  company: string;
  image?: string;
  rating: number;
}

export const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      quote:
        'Joseph transformed our entire web infrastructure. His expertise in cloud deployment and microservices saved us months of development time and reduced our infrastructure costs by 40%.',
      author: 'Sarah Chen',
      title: 'CTO',
      company: 'CloudScale Technologies',
      rating: 5,
    },
    {
      quote:
        'Working with Joseph on our React application was a game-changer. His attention to detail, performance optimization, and code quality are exceptional. Highly recommend.',
      author: 'Michael Rodriguez',
      title: 'Product Manager',
      company: 'DigitalForge Studios',
      rating: 5,
    },
    {
      quote:
        'The mobile app Joseph built for us exceeded all expectations. It went from concept to App Store in record time, and user feedback has been overwhelmingly positive.',
      author: 'Emma Thompson',
      title: 'Founder',
      company: 'NexaLearn Inc',
      rating: 5,
    },
    {
      quote:
        'Joseph is not just a developer—he\'s a strategic thinker who understands business needs. His solutions are elegant, scalable, and delivered on time.',
      author: 'David Kim',
      title: 'VP Engineering',
      company: 'StartupXYZ',
      rating: 5,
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

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="testimonials" className="section-container relative bg-gradient-to-b from-dark-900/50 to-dark-950">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{ y: [0, 20, 0], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-glow/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, -20, 0], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-secondary/5 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="space-y-4 mb-16"
      >
        <SectionHeader
          title="What Clients Say"
          subtitle="Trusted by industry leaders. Here's what they have to say."
          alignment="center"
        />
      </motion.div>

      {/* Testimonials Grid */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {testimonials.map((testimonial, idx) => (
          <motion.div key={idx} variants={itemVariants}>
            <motion.div
              whileHover={{ y: -10, shadow: '0 0 40px rgba(0, 216, 255, 0.3)' }}
              className="glass rounded-xl p-8 border border-dark-700 hover:border-cyan-glow/50 transition-smooth h-full flex flex-col"
            >
              {/* Star rating */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 + 0.2 }}
                className="flex gap-1 mb-4"
              >
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={18} className="text-cyan-glow fill-cyan-glow" />
                ))}
              </motion.div>

              {/* Quote */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 + 0.1 }}
                className="text-dark-200 text-lg leading-relaxed mb-6 italic flex-grow"
              >
                "{testimonial.quote}"
              </motion.p>

              {/* Author info */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 + 0.2 }}
                className="border-t border-dark-700 pt-6"
              >
                <div className="flex items-start gap-4">
                  {/* Avatar placeholder */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-glow to-accent-secondary flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-dark-950">
                      {testimonial.author.charAt(0)}
                    </span>
                  </div>

                  {/* Author details */}
                  <div className="flex-1">
                    <h4 className="font-semibold text-white">{testimonial.author}</h4>
                    <p className="text-sm text-cyan-glow">{testimonial.title}</p>
                    <p className="text-xs text-dark-400">{testimonial.company}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {/* Trust badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
      >
        {[
          { number: '50+', label: 'Happy Clients' },
          { number: '100%', label: 'Satisfaction Rate' },
          { number: '500+', label: 'Projects' },
          { number: '8+', label: 'Years Expertise' },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 + idx * 0.1 }}
          >
            <div className="text-2xl md:text-3xl font-bold text-cyan-glow mb-2">{stat.number}</div>
            <div className="text-sm md:text-base text-dark-400">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};
