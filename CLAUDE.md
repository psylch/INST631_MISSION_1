# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Architecture

This is a React + TypeScript single-page application visualizing AI research on memory manipulation. The project uses:

- **Vite** as the build tool
- **Tailwind CSS** for styling with PostCSS processing
- **Framer Motion** for animations and interactions
- **Custom CSS modules** for specialized components when needed

### Component Structure

The application follows a scroll-driven, modular design with these main sections:

1. **HeroSection** - Landing section with animated title and introduction
2. **CoreFindings** - Key research statistics with animated counters
3. **RoleAnalysis** - Interactive role-based data analysis
4. **AISimulator** - Interactive demonstration of AI editing effects
5. **BalanceView** - Concluding section on risks/opportunities
6. **ParallaxBackground** - Animated neural network background canvas

### Styling Architecture

- **Tailwind CSS**: Primary styling framework, configured in `tailwind.config.js`
- **PostCSS**: Configured in `postcss.config.js` for Tailwind processing
- **Custom CSS**: Located in `src/index.css` for global styles and component-specific overrides
- **CSS Modules**: Used sparingly for components requiring isolated styles

### Animation System

The project heavily relies on Framer Motion for:
- Scroll-triggered animations using IntersectionObserver
- Staggered text and element animations
- Interactive component state transitions
- Particle systems and background effects

### Content Requirements

Based on the development requirements document, the application should visualize research on "Synthetic Human Memories: The AI Memory Gap" with:

- **Immersive scroll-driven experience** with modular "slide" design
- **Dark/tech aesthetic** with deep blue/black backgrounds and neon accents
- **Data-driven visualizations** showing false memory statistics
- **Interactive elements** including role selection and AI editing simulator
- **Bilingual content** (English/Chinese) for research presentation

### Key Implementation Notes

- All components use React hooks for state management and intersection observers for scroll-based animations
- The ParallaxBackground component renders an animated neural network using HTML5 Canvas
- Responsive design is critical - components should work across mobile and desktop
- Animation performance is prioritized with proper cleanup in useEffect hooks

### Configuration Files

- `vite.config.ts`: Build configuration with PostCSS integration
- `tailwind.config.js`: Tailwind customization and content paths
- `postcss.config.js`: PostCSS plugins for Tailwind processing
- `tsconfig.json`: TypeScript configuration for React development

### Asset Requirements

The project requires specific visual assets as outlined in the assets production requirements document, including:
- Neural network backgrounds
- Brain imagery for memory visualization
- Role-based avatars for interactive sections
- Charts and data visualizations
- Before/after comparison images for the AI simulator