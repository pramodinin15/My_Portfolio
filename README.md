# Pramodini A N — Portfolio

A modern, responsive personal portfolio website built with **React + Vite + Tailwind CSS + Lucide React**.

## Features
- Dark/light mode toggle (persisted)
- Sticky navbar with smooth scrolling & mobile hamburger menu
- Hero with animated typing roles and profile photo
- About, Education timeline, Skills, Internship experience, Projects, Certifications, Activities, Contact sections
- Working resume download (`public/resume.pdf`)
- Contact form with mailto fallback (no fake "sent" messages)
- Fully responsive, glassmorphism design with purple/blue gradient accents

## Getting Started

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Deployment (Cloudflare Pages)
- Build command: `npm run build`
- Output directory: `dist`

## Things to update (optional)
1. **Certificate verification links** — add your certificate URLs in `src/data/portfolio.js` (`verify: null` currently) if you want them shown on each certificate card.
