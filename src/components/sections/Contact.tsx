'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { GlowButton } from '@/components/ui/GlowButton';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitStatus('loading');
    setIsLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formState),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus('success');
        setFormState({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitStatus('idle'), 3000);
      } else {
        setSubmitStatus('error');
        setTimeout(() => setSubmitStatus('idle'), 3000);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  const socialLinks = [
    { icon: Github, href: 'https://github.com', label: 'GitHub', color: 'hover:text-white' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn', color: 'hover:text-blue-400' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter', color: 'hover:text-blue-300' },
    { icon: Mail, href: 'mailto:joseph@example.com', label: 'Email', color: 'hover:text-cyan-glow' },
  ];

  return (
    <section id="contact" className="section-container relative">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute right-0 top-0 w-96 h-96 bg-cyan-glow/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute left-0 bottom-0 w-96 h-96 bg-accent-secondary/5 rounded-full blur-3xl"
        />
      </div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="heading-2 text-white mb-4"
      >
        Let's Build Something <span className="text-gradient">Extraordinary</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-dark-300 text-lg max-w-2xl mb-12"
      >
        Whether you have a project in mind, a collaboration opportunity, or just want to chat about technology, I'd love
        to hear from you. Let's connect and create something amazing together.
      </motion.p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
        {/* Left: Social links */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <h3 className="text-xl font-display font-semibold text-white">Connect With Me</h3>
            <p className="text-dark-400">Follow me on social media or reach out directly.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            {socialLinks.map((link, idx) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`flex items-center gap-3 px-6 py-3 rounded-lg glass border border-dark-700 hover:border-cyan-glow/50 transition-smooth ${link.color}`}
                  aria-label={link.label}
                >
                  <Icon size={20} />
                  <span className="font-semibold text-sm">{link.label}</span>
                </motion.a>
              );
            })}
          </div>

          {/* Alternative contact info */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="space-y-3 pt-4 border-t border-dark-700"
          >
            <div>
              <p className="text-dark-400 text-sm mb-1">Email</p>
              <a
                href="mailto:joseph@example.com"
                className="text-cyan-glow hover:text-cyan-bright transition-colors font-mono text-sm"
              >
                joseph@example.com
              </a>
            </div>
            <div>
              <p className="text-dark-400 text-sm mb-1">Location</p>
              <p className="text-white font-mono text-sm">San Francisco, CA</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: Contact form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <form
            onSubmit={handleSubmit}
            className="glass rounded-xl p-8 border border-dark-700 space-y-6 hover:border-cyan-glow/30 transition-smooth"
          >
            {/* Name */}
            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <label htmlFor="name" className="block text-sm font-semibold text-white mb-2">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formState.name}
                onChange={handleInputChange}
                placeholder="John Doe"
                required
                disabled={isLoading}
                className="w-full disabled:opacity-50"
              />
            </motion.div>

            {/* Email */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formState.email}
                onChange={handleInputChange}
                placeholder="john@example.com"
                required
                disabled={isLoading}
                className="w-full disabled:opacity-50"
              />
            </motion.div>

            {/* Message */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formState.message}
                onChange={handleInputChange}
                placeholder="Tell me about your project..."
                rows={5}
                required
                disabled={isLoading}
                className="w-full resize-none disabled:opacity-50"
              />
            </motion.div>

            {/* Submit button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <button
                type="submit"
                disabled={isLoading || submitStatus === 'success'}
                className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-4 h-4 border-2 border-transparent border-t-dark-950 rounded-full"
                    />
                    Sending...
                  </>
                ) : submitStatus === 'success' ? (
                  <>
                    <motion.span
                      animate={{ scale: [0, 1.2, 1] }}
                      transition={{ duration: 0.4 }}
                    >
                      ✓
                    </motion.span>
                    Message Sent!
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={18} />
                  </>
                )}
              </button>
            </motion.div>

            {/* Success/Error message */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{
                opacity:
                  submitStatus === 'success' || submitStatus === 'error' ? 1 : 0,
              }}
              transition={{ duration: 0.3 }}
              className={`text-sm font-semibold text-center py-2 rounded-lg ${
                submitStatus === 'success'
                  ? 'text-cyan-glow bg-cyan-glow/10'
                  : 'text-red-400 bg-red-400/10'
              }`}
            >
              {submitStatus === 'success'
                ? 'Thanks for reaching out! I'll get back to you soon.'
                : submitStatus === 'error'
                  ? 'Something went wrong. Please try again.'
                  : ''}
            </motion.div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
