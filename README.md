# Meet Chauhan - Personal Portfolio

Live portfolio website of **Meet Chauhan** (Full Stack & Frontend Developer - MERN, React, Next.js, Python FastAPI & AI), hosted on GitHub Pages with a custom domain at **[https://meetportfolio.dev/](https://meetportfolio.dev/)**.

![Live](https://img.shields.io/badge/Live-meetportfolio.dev-6366f1?style=flat)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat&logo=vite)
![CSS3](https://img.shields.io/badge/CSS-Modules-1572B6?style=flat&logo=css3)
![CI](https://img.shields.io/badge/Deploy-GitHub%20Actions-2088FF?style=flat&logo=githubactions)

## Highlights

- **Dark & Light Themes** - Persisted in `localStorage` with `Alt + T` keyboard shortcut and FOUC prevention.
- **Performance First** - Responsive WebP portrait (`320w` / `640w` / `760w`) with LCP preload, metric-adjusted font fallbacks, non-blocking Google Fonts, and `React.lazy` section code splitting.
- **Accessible & Responsive** - Desktop (`1440px+`) through mobile (`390px`) layouts, portal-isolated right slide-in mobile drawer, keyboard `Escape` handling, and ARIA labels.
- **Ask Meet's AI** - Lazy-loaded conversational assistant with voice input/readout (Web Speech API) covering projects, stack, education, certifications, and resume download.
- **SEO & Discoverability** - Canonical URL, Open Graph/Twitter cards, JSON-LD `Person` schema (including `hasCredential`), `manifest.json`, `robots.txt`, and `sitemap.xml`.
- **Contact Options** - Direct email (`contact@meetportfolio.dev`), LinkedIn, GitHub, WhatsApp, draft composer (Gmail Web / mail app / copy text), and optional env-gated in-page POST form (`VITE_CONTACT_ENDPOINT`).

## Sections

1. **Hero** - Introduction, typewriter role strip, portrait showcase, and credential marquee
2. **About Me** - Bio, core strengths, active R&D strip, and interactive CLI card
3. **Statistics** - Animated key metrics
4. **What I Build** - Core engineering domains
5. **Skills** - Categorized technical stack
6. **Projects** - Featured projects with code preview & detail modals
7. **Experience** - Career and hackathon timeline
8. **Certifications** - Verified credentials (including **MongoDB Vector Search** Credly badge + PDF viewer)
9. **Education** - Academic background (CVMU BCA `8.73 CGPA` & LSBU Foundation)
10. **Resume** - In-page PDF preview modal, new-tab view, and download
11. **Contact** - Primary channels, direct message form, availability status, and WhatsApp link
12. **Footer** - Quick navigation, branded contact links, and copyright

## Projects (8)

- **OmniBridge (Phone-to-Laptop Remote, Camera & File Drop)** - [Live](https://omnibridge.tech) *(Render free tier: ~30-60s wake-up)*
- **HP Personal Expense Tracker (WealthPulse MERN + PWA)** - [Live](https://hp-expense-tracker.onrender.com) *(Render free tier: ~30-60s wake-up)* · [GitHub](https://github.com/MeetAj369/HP-Expense-Tracker)
- **GenOS (Generational Intelligence OS)** - [Live](https://meetaj369.github.io/GenOS/) · [GitHub](https://github.com/MeetAj369/GenOS)
- **CareerSync (TechSprint 2.0 Hackathon)** - Next.js 16, React 19, FastAPI & PostgreSQL
- **HP TechPulse (IT Asset Lifecycle)** - [GitHub](https://github.com/MeetAj369/HP-TechPulse)
- **HP Mobile Store (E-Commerce & POS)** - [Live](https://meetaj369.github.io/HP_MobileStore_Final/) · [GitHub](https://github.com/MeetAj369/HP_MobileStore_Final)
- **AI Chat Assistant** - [GitHub](https://github.com/MeetAj369/AI-Chat-Assistant)
- **Personal Developer Portfolio** - [Live](https://meetportfolio.dev/) · [GitHub](https://github.com/MeetAj369/Meet-Portfolio)

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React 18 | UI library |
| Vite 8 | Build tool & dev server |
| CSS Modules | Scoped component styles |
| Lucide React | Iconography |
| Matter.js | Interactive physics effects |
| GitHub Actions + `gh-pages` | Automated CI build & deployment |

## Getting Started

Prerequisites: **Node.js 20+** and **npm**.

```bash
git clone https://github.com/MeetAj369/Meet-Portfolio.git
cd Meet-Portfolio
npm ci
npm run dev
```

The dev server opens at `http://localhost:3000`.

### Scripts

```bash
npm run dev       # Start local Vite dev server
npm run build     # Build production bundle into dist/
npm run preview   # Preview dist/ locally
npm run deploy    # Manual build + publish dist/ to gh-pages
```

## Optional Environment Variables

Copy [`.env.example`](.env.example) to `.env.local` for local testing, or configure them as **GitHub repository secrets** for automated builds:

| Variable | Purpose | Default when unset |
| --- | --- | --- |
| `VITE_CONTACT_ENDPOINT` | POST URL (e.g., Formspree or Web3Forms) for direct in-page form submissions | Uses Gmail Web / Mail App / Copy Draft workflow |
| `VITE_CF_ANALYTICS_TOKEN` | Cloudflare Web Analytics beacon token | Disabled (zero analytics requests) |
| `VITE_UMAMI_WEBSITE_ID` | Umami site ID (requires `VITE_UMAMI_SCRIPT_URL`) | Disabled |
| `VITE_UMAMI_SCRIPT_URL` | HTTPS URL of Umami tracker script | Disabled |

## Project Structure

```text
Meet-Portfolio/
├── .github/workflows/deploy.yml   # CI build + gh-pages deployment
├── .env.example                   # Optional contact/analytics env vars
├── public/
│   ├── CNAME                      # Custom domain (meetportfolio.dev)
│   ├── 404.html                   # GitHub Pages SPA/resume redirect
│   ├── favicon.svg
│   ├── manifest.json
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── google62a3740877bd1c91.html
│   ├── Certificates/              # Verified certificate PDFs
│   └── uploads/                   # Optimized WebP images, OG card & resume PDF
├── src/
│   ├── components/
│   │   ├── common/                # Navbar, Footer, AIAssistant, ThemeToggle, Modal, etc.
│   │   └── sections/              # Hero, About, Statistics, WhatIBuild, Skills, Projects, Experience, Certifications, Education, Resume, Contact
│   ├── data/                      # Structured content (personalInfo, projects, skills, certifications, etc.)
│   ├── hooks/                     # Custom React hooks
│   ├── styles/                    # Typography, animations & global tokens
│   ├── utils/                     # Navigation & helper utilities
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

## Resume Path

Replace the resume PDF at:

```text
public/uploads/Meet_Chauhan_Resume.pdf
```

All in-page previews, new-tab links, and download buttons point to `/uploads/Meet_Chauhan_Resume.pdf`.

## Deployment

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which installs dependencies with `npm ci`, builds `dist/`, verifies critical files (`index.html`, `CNAME`, `robots.txt`, `sitemap.xml`, `manifest.json`), and publishes `dist/` to the `gh-pages` branch served at `https://meetportfolio.dev/`.

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Alt + T` | Toggle dark / light theme |
| `Escape` | Close open mobile menu, modal, or AI assistant |

## Contact

- Portfolio: [https://meetportfolio.dev/](https://meetportfolio.dev/)
- Email: [contact@meetportfolio.dev](mailto:contact@meetportfolio.dev)
- LinkedIn: [linkedin.com/in/meetaj0369](https://www.linkedin.com/in/meetaj0369/)
- GitHub: [github.com/MeetAj369](https://github.com/MeetAj369)

© 2026 Meet Chauhan. All rights reserved.
