'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface GlowButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export const GlowButton: React.FC<GlowButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  disabled = false,
  className = '',
  type = 'button',
}) => {
  const baseClass = 'font-semibold rounded-lg transition-smooth inline-flex items-center justify-center gap-2 font-display';

  const variantClass = {
    primary: 'bg-cyan-glow text-dark-950 shadow-glow hover:shadow-glow-lg hover:scale-105 active:scale-95',
    outline: 'border border-cyan-glow text-cyan-glow hover:bg-cyan-glow/10 hover:shadow-glow-sm',
    ghost: 'text-white hover:text-cyan-glow',
  };

  const sizeClass = {
    sm: 'text-sm px-4 py-2',
    md: 'text-base px-6 py-3',
    lg: 'text-lg px-8 py-4',
  };

  const buttonClass = `${baseClass} ${variantClass[variant]} ${sizeClass[size]} ${className} disabled:opacity-50 disabled:cursor-not-allowed`;

  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      {href ? (
        <a href={href} className={buttonClass}>
          {children}
        </a>
      ) : (
        <button onClick={onClick} disabled={disabled} type={type} className={buttonClass}>
          {children}
        </button>
      )}
    </motion.div>
  );
};
