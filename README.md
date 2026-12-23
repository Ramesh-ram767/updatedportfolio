# Manikala Ramesh — Developer Portfolio

A personal developer portfolio for **Manikala Ramesh** (`Full Stack Developer | AI/ML Enthusiast`), built with React, Vite, Tailwind CSS, Motion, Three.js, and a Vercel Serverless Function powered by Resend.

> **Repository:** https://github.com/Ramesh-ram767/updatedportfolio

---

## Features & Sections

- **Interactive Intro Splash (`IntroSplash`)** — WebGL2 `AcidSquares` background with `ParticleText` greeting, click/tap/keyboard entry, Web Speech API welcome, and animated curtain transition.
- **Floating Pill Navbar (`Navbar`)** — Translucent glass navigation overlay with logo, smooth scrolling, mobile menu, and persistent **Dark / Light theme toggle** (respects system preference on first visit and saves to `localStorage`).
- **01 · Hero** — Full-bleed sunset background photo (independent of theme changes), Uiverse Realism CTA button, `FoldSend` Resume download button, colorful vertical social rail, scroll indicator, and animated achievement stat counters.
- **02 · About Me (360° Holographic 3D)** — Interactive Three.js holographic stage loading `public/models/manikala-ramesh-avatar.glb` with manual Y-axis 360° drag rotation, repeating bottom-to-top lightning scanline materialization, and 3 clickable information markers (`Basic Information`, `Future Vision`, `My Journey`).
- **03 · Technical Skills** — Symmetrical 2-column grid across 8 categories (`Programming`, `Frontend`, `Backend`, `Databases`, `AI/ML`, `UI/UX Design`, `Tools`, `AI Tools`) with 3D tilt cards and brand icons.
- **04 · Certifications** — Full-width 3D Gradient Carousel with mouse-wheel horizontal navigation, dynamic background tinting, company icons, and links to verified certificates.
- **05 · Featured Projects** — Full-width horizontal snap-scrolling showcase with mouse-wheel support, `DepthCard` interaction, expandable tech stack badges, accessible detail modal (`ProjectModal`), and `FoldSend` action buttons for:
  - **AgriPredict AI** (`AI/ML · AgriTech`)
  - **Civic Resolve AI** (`AI/ML · Computer Vision · Social Impact`)
  - **OUR LITTLE UNIVERSE** (`Full Stack · Creative Web App`)
  - **Dead Reckoning System** (`Software Engineering · Navigation` — Prototype)
- **06 · Experience** — Scroll-linked straight vertical timeline combining internship experience (`Plasmid`), hackathons (`CodeRush2k25`, `FusionX Hackathon`), competitive milestones (`Flipkart`, `LeetCode`), and student community roles (`ISTE — Student Chapter`, `IEEE CIS — Mohan Babu University`).
- **07 · Education** — Hierarchical tree flow diagram with institution logos for B.Tech CSE (AI & ML) at Mohan Babu University, Intermediate (MPC) at Shree Sarada Junior College, and SSC at Z.P. High School.
- **08 · Contact & Footer** — Validated contact form connected to `/api/contact` (Vercel Serverless Function + Resend) with honeypot spam protection, rate limiting, `FoldSend` submit button, copy-email action, and `mailto:` fallback.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React `19.3.1`, Vite `8.4.5`, Tailwind CSS `4.3.5` (`@tailwindcss/vite`) |
| Animation & UI | `motion` `15.0.3`, `lucide-react` `1.94.0` |
| 3D & Graphics | `three` `0.188.0` (`GLTFLoader`, `MeshoptDecoder`), WebGL2 GLSL shaders |
| Backend / Email | Vercel Serverless Function (`api/contact.js`), `resend` `6.51.0` |
| Fonts | Fraunces (Larken fallback), Cormorant Garamond (The Seasons fallback), Times New Roman for section headings |

---

## Project Structure

```text
├── api/
│   └── contact.js              # Vercel Serverless Function (Resend test mode)
├── public/
│   ├── favicon.svg
│   └── models/
│       ├── logo-portfolio.png
│       ├── manikala-ramesh-avatar.glb
│       └── README.md
├── src/
│   ├── assets/
│   │   ├── education/          # University, Intermediate, and School logos
│   │   └── profile/            # Hero background photo
│   ├── components/
│   │   ├── about3d/            # Three.js holographic scene, avatar, platform, markers
│   │   ├── layout/             # Navbar, Footer, ScrollProgress
│   │   ├── sections/           # Hero, About, Skills, Certifications, Projects, Experience, Education, Contact
│   │   └── ui/                 # Reusable UI & animated components (FoldSend, AcidSquares, ParticleText, etc.)
│   ├── context/
│   │   └── ThemeContext.jsx    # Dark / Light theme state and persistence
│   ├── data/                   # Editable content files (profile, about, skills, projects, experience, achievements, leadership, education)
│   ├── App.jsx
│   ├── index.css               # Design tokens, dual theme variables, typography
│   └── main.jsx
├── .env.example                # Required server-side environment variables template
├── index.html
├── package.json
├── vercel.json                 # SPA rewrite rule excluding /api/*
└── vite.config.js
```

---

## Local Development

### Prerequisites
- Node.js 18+ (recommended 20+)
- npm

### Commands

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## Deployment on Vercel

1. Import this repository (`Ramesh-ram767/updatedportfolio`) into [Vercel](https://vercel.com/).
2. Configure the build settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add these **server-side Environment Variables** in **Project Settings → Environment Variables** (never prefix with `VITE_`):

| Variable | Value / Description |
| --- | --- |
| `RESEND_API_KEY` | Your Resend API key (`re_...`) |
| `CONTACT_RECEIVER_EMAIL` | Your Resend account email (e.g. `rameshmanikala25@gmail.com`) |
| `CONTACT_FROM_EMAIL` | `onboarding@resend.dev` (for Resend test mode without a custom domain) |

4. Deploy and test a real submission on `/api/contact`.

> **Note (Resend Test Mode):** Without a verified custom domain, Resend delivers notification emails only to `CONTACT_RECEIVER_EMAIL` (with `replyTo` set to the visitor's email) and does not send automatic confirmation emails to visitors.

`vercel.json` already routes all non-API paths to `index.html` while keeping `/api/*` mapped to serverless functions.

---

## Updating Content

All portfolio content is separated from UI components inside `src/data/`:

- `src/data/profile.js` — Name, headline, email, resume link, hero stats, navigation links, and social profiles
- `src/data/about.js` — Holographic About Me marker content
- `src/data/skills.js` — Skill categories, descriptions, and items
- `src/data/achievements.js` — Certifications and hackathon/competition milestones
- `src/data/projects.js` — Project descriptions, stacks, screenshots, and links
- `src/data/experience.js` — Internship details
- `src/data/leadership.js` — Student chapter and community roles
- `src/data/education.js` — Academic timeline and logos

---

## Credits & Attributions

- **Realism Button** — adapted from [Uiverse.io by Spacious74](https://uiverse.io/Spacious74/helpless-tiger-55) (MIT License)
- **Layered 3D Glass Card (`LigerCard3D`)** — adapted from [Uiverse.io by Smit-Prajapati](https://uiverse.io/Smit-Prajapati/smart-liger-5) (MIT License)
- **FoldSend, AcidSquares, ParticleText** — integrated from open-source [React Bits](https://reactbits.dev/) components

---

## Contact

- **Email:** [rameshmanikala25@gmail.com](mailto:rameshmanikala25@gmail.com)
- **GitHub:** https://github.com/Ramesh-ram767
- **LinkedIn:** https://linkedin.com/in/ramesh-manikala-285019328
- **LeetCode:** https://leetcode.com/u/manikala-ramesh
- **HackerRank:** https://www.hackerrank.com/profile/rameshmanikala25
- **Instagram:** https://www.instagram.com/ramesh_verse_224/?hl=en
- **Resume:** [View Resume](https://drive.google.com/file/d/19_I0mfYfkaUw5uFBiVhwa8LH43PMJ3d6/view?usp=sharing)

---

© 2026 Manikala Ramesh . Future Founder . FarmeCare
