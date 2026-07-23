# Rahul Chanda Sil — Developer Portfolio

A premium, production-ready portfolio built for Backend / Full Stack Developer
job applications.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** (build tool, dev server)
- **Tailwind CSS v4** (CSS-first theme via `@theme`)
- **Framer Motion** (animations)
- **React Icons** + **Lucide React** (icons)
- **React Router DOM** (routing, lazy-loaded pages)

## Getting Started

```bash
npm install
npm run dev       # start dev server (http://localhost:5173)
npm run build     # type-check + production build -> dist/
npm run preview   # preview the production build locally
```

## Resume

Your resume PDF is already included at `public/resume.pdf` and wired up to
both "Download Resume" buttons (navbar + hero). Replace that file to update it.

## Project Structure

```
src/
  components/
    ui/        Reusable primitives (Button, IconButton)
    common/     Shared building blocks (FadeIn, SectionHeading, FloatingBlobs, TerminalWindow)
  layouts/      App shell (Navbar, MainLayout)
  sections/     Page sections (HeroSection, AboutSection, ...)
  pages/        Route-level pages (Home)
  hooks/        Reusable hooks (scroll-spy, rotating text, body-scroll lock...)
  lib/          Utilities shared with UI code (cn() classname merge)
  data/         Typed content (site config, nav, socials, about copy)
  types/        Shared TypeScript interfaces
  utils/        Small standalone helpers (smooth-scroll)
  assets/       Static images/media
```

## Design System

| Token       | Value      | Usage                          |
|-------------|------------|---------------------------------|
| `--color-bg`| `#0B0F19`  | Page background                 |
| `--color-primary` | `#3B82F6` | Primary CTAs, links       |
| `--color-secondary` | `#8B5CF6` | Gradient accent          |
| `--color-accent` | `#06B6D4` | Highlights, active states  |
| `--color-text` | `#F8FAFC` | Body/heading text            |

Fonts: **Space Grotesk** (display), **Inter** (body), **JetBrains Mono**
(the recurring "developer console" motif used in eyebrows, the logo mark,
and the terminal-style visual in About).

## Status

✅ Project setup · ✅ Theme · ✅ Navbar · ✅ Hero · ✅ About
✅ Skills · ✅ Projects · ✅ Experience/Education · ✅ Contact · ✅ Footer

All content is sourced from the provided resume. To update it, edit the
files in `src/data/` (`site.ts`, `about.ts`, `skills.ts`, `projects.ts`,
`experience.ts`, `socials.ts`) - no component code needs to change.

## Accessibility & Performance Notes

- Visible focus rings (`:focus-visible`) throughout
- `prefers-reduced-motion` respected globally and in individual animations
- Route-level code splitting via `React.lazy`
- Semantic landmarks (`<header>`, `<main>`, `<nav>`) and descriptive `aria-label`s
- SEO meta tags (title, description, Open Graph, Twitter Card) in `index.html`
