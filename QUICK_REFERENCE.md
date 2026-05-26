# 🚀 Quick Reference Guide

## Essential Commands

```bash
# Install dependencies (first time)
npm install

# Start development server (with hot reload)
npm run dev
# → Open http://localhost:3000

# Build for production
npm run build

# Start production server (after build)
npm run start

# Type check without building
npm run type-check

# Lint code
npm run lint
```

## File Locations - Quick Guide

| What | Where |
|------|-------|
| **Page content** | `src/app/page.tsx` |
| **Global styles** | `src/app/globals.css` |
| **Tailwind config** | `tailwind.config.ts` |
| **Navbar** | `src/components/layout/Navbar.tsx` |
| **Hero section** | `src/components/sections/Hero.tsx` |
| **About section** | `src/components/sections/About.tsx` |
| **Skills section** | `src/components/sections/Skills.tsx` |
| **Projects section** | `src/components/sections/Projects.tsx` |
| **Experience section** | `src/components/sections/Experience.tsx` |
| **Contact section** | `src/components/sections/Contact.tsx` |
| **Footer** | `src/components/layout/Footer.tsx` |
| **UI components** | `src/components/ui/` |

## Customization Checklist

### 1. Personal Information
- [ ] Update name in Navbar
- [ ] Update bio in Hero
- [ ] Update roles in Hero `roles` array
- [ ] Update About bio text
- [ ] Update email in Contact
- [ ] Update social links in Footer

### 2. Projects
- [ ] Replace 4 projects in `src/components/sections/Projects.tsx`
- [ ] Update project titles
- [ ] Update project descriptions
- [ ] Update tech stack tags
- [ ] Add real project links
- [ ] Add GitHub repo links

### 3. Experience
- [ ] Update 4 positions in `src/components/sections/Experience.tsx`
- [ ] Update company names
- [ ] Update dates
- [ ] Update job titles
- [ ] Update achievements/bullets

### 4. Skills
- [ ] Update skill categories in `src/components/sections/Skills.tsx`
- [ ] Add/remove skills as needed
- [ ] Organize by proficiency if desired

### 5. Branding
- [ ] Update logo/monogram in `Navbar.tsx`
- [ ] Customize colors in `tailwind.config.ts`
- [ ] Change fonts in `globals.css`
- [ ] Update favicon in `layout.tsx`

## Component Quick Reference

### Using GlowButton
```tsx
<GlowButton variant="primary" onClick={() => {}}>
  Click Me
</GlowButton>
// variants: 'primary' | 'outline' | 'ghost'
// sizes: 'sm' | 'md' | 'lg'
```

### Using SkillBadge
```tsx
<SkillBadge skill="React" index={0} />
// Automatically animates with stagger
```

### Using ProjectCard
```tsx
<ProjectCard
  title="Project Name"
  description="Short description"
  technologies={['React', 'Node.js']}
  link="https://project.com"
  github="https://github.com/username/repo"
  index={0}
/>
```

### Using SectionHeader
```tsx
<SectionHeader 
  title="Section Title"
  subtitle="Optional subtitle"
  alignment="center"
/>
```

### Using AnimatedText
```tsx
<AnimatedText 
  text="Static text" 
  typewriter={false}
/>
// Or with typewriter:
<AnimatedText 
  text="Animated text"
  typewriter={true}
/>
```

## Color Usage in Tailwind

```tsx
// Cyan glow (primary accent)
className="text-cyan-glow"
className="bg-cyan-glow"
className="border-cyan-glow"

// Dark backgrounds
className="bg-dark-950"
className="bg-dark-900"
className="bg-dark-800"

// Text colors
className="text-white"
className="text-dark-300"
className="text-dark-400"

// Shadows
className="shadow-glow"
className="shadow-glow-lg"
className="shadow-neon"
```

## Framer Motion Patterns

### Fade In On Scroll
```tsx
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
  Content
</motion.div>
```

### Fade Up On Scroll
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
  Content
</motion.div>
```

### Hover Effect
```tsx
<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Content
</motion.div>
```

### Stagger Children
```tsx
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

<motion.div
  variants={containerVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
>
  {/* Children animate with stagger */}
</motion.div>
```

## CSS Classes

### Containers
```tsx
className="section-container"  // Max width + padding
className="safe-padding"       // Responsive padding
```

### Text
```tsx
className="heading-1"           // Large heading
className="heading-2"           // Medium heading
className="heading-3"           // Small heading
className="text-gradient"       // Gradient text
```

### Buttons
```tsx
className="btn-primary"         // Primary button
className="btn-outline"         // Outline button
className="btn-ghost"           // Ghost button
```

### Effects
```tsx
className="glass"               // Glassmorphism
className="glow-border"         // Glowing border
className="blur-in"             // Blur effect
className="transition-smooth"   // Smooth transition
```

## Deployment Quick Links

- **Vercel**: https://vercel.com (recommended)
- **Netlify**: https://netlify.com
- **DigitalOcean**: https://digitalocean.com
- **AWS**: https://aws.amazon.com
- **Heroku**: https://heroku.com

## Performance Tips

1. **Use `whileInView` for animations** - Only animate when visible
2. **Set `viewport={{ once: true }}`** - Only animate once
3. **Keep animations under 1s** - Faster is better
4. **Use transform & opacity only** - Most performant
5. **Avoid layout-triggering properties** - width, height, left, top

## Debugging

### Check TypeScript errors
```bash
npm run type-check
```

### View build output
```bash
npm run build -- --debug
```

### Test production build locally
```bash
npm run build
npm run start
```

### Clear cache
```bash
rm -rf .next
npm run dev
```

## Common Customizations

### Change accent color
1. Edit `tailwind.config.ts` - `cyan.glow` value
2. Update `globals.css` - `--color-cyan` variable
3. Update box-shadow glow values if needed

### Change font
1. Edit `globals.css` - Update `@import` URL
2. Edit CSS variables in `:root`
3. Update `tailwind.config.ts` - `fontFamily` section

### Add new section
1. Create file in `src/components/sections/`
2. Use pattern from existing sections
3. Import and add to `src/app/page.tsx`
4. Create navigation link in Navbar

### Add animation
1. Add keyframes to `tailwind.config.ts`
2. Use in `className` with `animate-` prefix
3. Or define Framer Motion variant for reuse

## Useful Links

- **Git**: https://git-scm.com
- **GitHub**: https://github.com
- **VS Code**: https://code.visualstudio.com
- **Node.js**: https://nodejs.org
- **npm**: https://npmjs.com

## 🎯 First Steps After Project Setup

1. ✅ Read `README.md` for overview
2. ✅ Read `SETUP_GUIDE.md` for installation
3. ✅ Read `PROJECT_OVERVIEW.md` for architecture
4. ✅ Run `npm install`
5. ✅ Run `npm run dev`
6. ✅ Open `http://localhost:3000`
7. ✅ Customize content with your info
8. ✅ Test changes with hot reload
9. ✅ Run `npm run build` to create production build
10. ✅ Deploy to Vercel or platform of choice

---

**Happy coding! Your portfolio is ready to shine.** ✨
