# Joseph F. Otokpa - Portfolio Website

A world-class, state-of-the-art personal portfolio website for Joseph F. Otokpa, a full-stack software developer specializing in web, mobile, game development, and cloud deployment.

## 🎨 Design & Features

### Aesthetic
- **Theme**: Dark, premium, futuristic
- **Color Palette**: Deep navy/black (#0A0A0F) with electric cyan accents (#00D8FF)
- **Typography**: Syne (display) + JetBrains Mono (code) + Inter (body)

### Visual Elements
- ✨ Animated gradient noise and grid pattern backgrounds
- 💫 Glowing accent lines and borders with cyan glow effects
- 🎬 Smooth staggered entrance animations on every section
- 🌀 Parallax and floating elements in hero section
- 🎯 Scroll-triggered reveals with fade-up + blur-in effects
- 🎪 Animated skill badges and orbit layouts
- 🖱️ Custom animated cursor (desktop only)
- 🎨 Grain texture overlay on entire page
- 🔮 Glassmorphism cards for projects (backdrop-filter blur)

## 🏗️ Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout with metadata & fonts
│   ├── page.tsx          # Main page assembling sections
│   └── globals.css       # Global styles with Tailwind & custom animations
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx    # Fixed navigation with mobile menu
│   │   └── Footer.tsx    # Footer with social links
│   ├── sections/
│   │   ├── Hero.tsx      # Hero section with typewriter effect
│   │   ├── About.tsx     # About section with stats grid
│   │   ├── Skills.tsx    # Skills section with categorized badges
│   │   ├── Projects.tsx  # Projects grid with glassmorphism cards
│   │   ├── Experience.tsx # Animated timeline
│   │   └── Contact.tsx   # Contact form & social links
│   └── ui/
│       ├── GlowButton.tsx      # Animated button component
│       ├── SkillBadge.tsx      # Skill badge component
│       ├── ProjectCard.tsx     # Project card component
│       ├── SectionHeader.tsx   # Section header with animation
│       ├── AnimatedText.tsx    # Typewriter text effect
│       └── CustomCursor.tsx    # Custom cursor with glow effect
├── tailwind.config.ts    # Extended theme configuration
├── next.config.ts        # Next.js configuration
└── package.json          # Dependencies
```

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom configuration
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Syne, JetBrains Mono, Inter)

## 📋 Sections

### 1. **Navbar**
- Fixed, blurred glass navbar
- Monogram logo "JFO" with cyan styling
- Smooth scroll navigation
- Mobile hamburger menu with animated transitions

### 2. **Hero**
- Full viewport height
- Animated greeting + typewriter effect for roles
- Floating tech icons orbiting background
- Primary & outline CTA buttons
- Animated scroll indicator

### 3. **About**
- Two-column layout (bio + stats)
- Professional bio text
- Stats grid: Years, Projects, Tech Stacks, Domains
- Animated borders and hover effects

### 4. **Skills**
- Categorized skill badges
- Categories: Languages, Frameworks, Cloud & DevOps, Game Dev, Databases, Tools
- Hover glow effects
- Animated reveal on scroll

### 5. **Projects**
- 4 featured projects in grid layout
- Glassmorphism cards with hover lifts
- Tech stack tags for each project
- Links to live projects and GitHub repos
- "View all on GitHub" CTA

### 6. **Experience**
- Vertical animated timeline
- 4 career positions with details
- Animated timeline dots and connecting lines
- Hover effects and staggered reveals

### 7. **Contact**
- Two-column layout (social + form)
- Social media links (GitHub, LinkedIn, Twitter, Email)
- Contact form with validation
- Loading states and success messages
- Alternative contact info

### 8. **Footer**
- Minimal design
- Copyright info
- Social links
- Back-to-top button

## 🎯 Key Features

✅ **100% TypeScript** - Full type safety across all components  
✅ **Mobile-Responsive** - Flawless design from 375px to 1440px+  
✅ **Performance Optimized** - Target Lighthouse 90+ scores  
✅ **Accessibility First** - WCAG compliance and reduced motion support  
✅ **No External UI Libraries** - Everything built from scratch  
✅ **Custom Animations** - Framer Motion variants for smooth interactions  
✅ **Premium Polish** - Surgical precision in every detail  

## 🛠️ Installation

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Setup

1. **Install dependencies**
```bash
npm install
# or
yarn install
# or
pnpm install
```

2. **Start development server**
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. **Open browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Building for Production

```bash
# Build the project
npm run build

# Start production server
npm run start
```

## 🔍 Type Checking

```bash
npm run type-check
```

## 📱 Responsive Design

The site is designed mobile-first and includes optimized breakpoints:
- **Mobile**: 375px - 640px
- **Tablet**: 641px - 1024px
- **Desktop**: 1025px+

All sections adapt gracefully across screen sizes with responsive layouts, typography, and spacing.

## ♿ Accessibility

- Full keyboard navigation support
- ARIA labels on interactive elements
- Color contrast meets WCAG AA standards
- Respects `prefers-reduced-motion` preference
- Semantic HTML structure
- Focus states on all interactive elements

## 🎬 Animation Performance

- GPU-accelerated animations using `transform` and `opacity`
- Optimized Framer Motion variants
- Debounced scroll listeners
- Will-change CSS hints for performance
- Respects system motion preferences

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to customize the color palette:
```typescript
colors: {
  cyan: {
    glow: '#00d8ff',    // Primary accent
    bright: '#00f5ff',  // Brighter accent
    dim: '#0099cc',     // Dimmer accent
  },
  // ... more colors
}
```

### Fonts
Fonts are imported in `globals.css` from Google Fonts. Modify the `@import` URLs or update CSS variables.

### Animations
Tailwind animation keyframes and Framer Motion variants are defined in `tailwind.config.ts` and individual components.

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Platforms
The project is optimized for any Node.js-compatible platform:
- Netlify
- AWS Amplify
- Digital Ocean
- Railway
- Render

Ensure your host supports Node.js 18+ and can run `npm run build && npm run start`.

## 📊 Performance Targets

- **Lighthouse Performance**: 95+
- **Lighthouse Accessibility**: 100
- **Lighthouse Best Practices**: 95+
- **Lighthouse SEO**: 100
- **Core Web Vitals**: All green

## 📝 Content

The website includes placeholder content for:
- 4 featured projects (SwiftShip, NexaLearn, Voidscape, CloudPilot)
- 4 career experiences
- 6 skill categories with 40+ skills
- Professional bio and contact information

Replace all placeholder text and links with actual project details.

## 🔐 Environment Variables

Currently, no environment variables are required. For future integrations:

Create a `.env.local` file:
```bash
NEXT_PUBLIC_API_URL=your_api_url
NEXT_PUBLIC_GITHUB_PROFILE=your_github_username
```

## 🤝 Contributing

This is a personal portfolio. Modifications welcome for personal use!

## 📄 License

This portfolio design is personal property. Please do not replicate without permission.

## 👤 About Joseph F. Otokpa

**Full-Stack Software Developer** specializing in:
- Web Development (React, Next.js, Node.js)
- Mobile Apps (React Native, Flutter)
- Game Development (Unity, Godot)
- Cloud & DevOps (AWS, GCP, Docker, Kubernetes)

**Languages**: Go, Python, JavaScript, TypeScript, Java, C#  
**Databases**: PostgreSQL, MongoDB, Redis, Firebase  
**APIs**: REST, GraphQL, gRPC  

---

Built with ❤️ using Next.js, Tailwind CSS, and Framer Motion.
