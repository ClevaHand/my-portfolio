import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          50: '#f8f8fa',
          100: '#f0f0f6',
          200: '#e1e1ed',
          300: '#c9c9de',
          400: '#adadc4',
          500: '#8e8eaa',
          600: '#6b6b85',
          700: '#4a4a5e',
          800: '#2a2a35',
          900: '#1a1a1f',
          950: '#0a0a0f',
        },
        cyan: {
          glow: '#00d8ff',
          bright: '#00f5ff',
          dim: '#0099cc',
        },
        accent: {
          primary: '#00d8ff',
          secondary: '#2dd4bf',
          tertiary: '#06b6d4',
        },
      },
      fontFamily: {
        display: ['var(--font-syne)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'bounce-gentle': 'bounceGentle 2s ease-in-out infinite',
        'typewriter': 'typewriter 3.5s steps(40, end)',
        'blink-caret': 'blink-caret 0.75s step-end infinite',
        'orbit': 'orbit 20s linear infinite',
        'shimmer': 'shimmer 2s infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { 'box-shadow': '0 0 20px rgba(0, 216, 255, 0.3)' },
          '50%': { 'box-shadow': '0 0 40px rgba(0, 216, 255, 0.6)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        typewriter: {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
        'blink-caret': {
          '0%, 49%': { borderRightColor: '#00d8ff' },
          '50%, 100%': { borderRightColor: 'transparent' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg) translateX(200px) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(200px) rotate(-360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        gradientShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(var(--tw-gradient-stops))',
        'grid-pattern': `linear-gradient(0deg, transparent 24%, rgba(0, 216, 255, 0.05) 25%, rgba(0, 216, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 216, 255, 0.05) 75%, rgba(0, 216, 255, 0.05) 76%, transparent 77%, transparent), 
          linear-gradient(90deg, transparent 24%, rgba(0, 216, 255, 0.05) 25%, rgba(0, 216, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 216, 255, 0.05) 75%, rgba(0, 216, 255, 0.05) 76%, transparent 77%, transparent)`,
      },
      boxShadow: {
        'glow-sm': '0 0 10px rgba(0, 216, 255, 0.3)',
        'glow': '0 0 20px rgba(0, 216, 255, 0.5)',
        'glow-lg': '0 0 40px rgba(0, 216, 255, 0.6)',
        'glow-xl': '0 0 60px rgba(0, 216, 255, 0.4)',
        'neon': '0 0 20px rgba(0, 216, 255, 0.8), inset 0 0 20px rgba(0, 216, 255, 0.2)',
      },
      backdropFilter: {
        blur: 'blur(10px)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
    },
  },
  plugins: [],
};

export default config;
