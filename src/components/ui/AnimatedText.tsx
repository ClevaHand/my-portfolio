'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface AnimatedTextProps {
  text: string | string[];
  className?: string;
  delay?: number;
  typewriter?: boolean;
  cycle?: boolean;
  cursorColor?: string;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = '',
  delay = 0,
  typewriter = false,
  cycle = false,
  cursorColor = 'text-cyan-glow',
}) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const texts = Array.isArray(text) ? text : [text];
  const currentText = texts[currentIndex];

  useEffect(() => {
    if (!typewriter) return;

    let timer: NodeJS.Timeout;
    const delayBetweenChars = 50;

    if (displayText.length < currentText.length) {
      timer = setTimeout(() => {
        setDisplayText(currentText.slice(0, displayText.length + 1));
      }, delayBetweenChars);
    } else if (cycle && currentIndex < texts.length - 1) {
      timer = setTimeout(() => {
        setCurrentIndex(currentIndex + 1);
        setDisplayText('');
      }, 2000);
    }

    return () => clearTimeout(timer);
  }, [displayText, currentText, typewriter, cycle, currentIndex, texts]);

  if (!typewriter) {
    return (
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay }}
        className={className}
      >
        {text}
      </motion.span>
    );
  }

  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, delay }}
      className={`${className} relative`}
    >
      {displayText}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        className={`inline-block w-0.5 h-[1em] ml-1 bg-cyan-glow ${cursorColor}`}
      />
    </motion.span>
  );
};
