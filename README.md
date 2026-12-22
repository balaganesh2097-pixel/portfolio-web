# Balaganesh M. | Backend Developer Portfolio

A modern single-page portfolio built with **React + Vite + TypeScript**, styled with **Tailwind CSS**, and animated with **Motion**. It presents backend engineering work across Home, Experience, Projects, Skills and Contact sections, with subtle 3D depth effects and a working contact form.

## Features

- **Home:** hero with the name flipping up in 3D on load, a mouse-reactive 3D card group, the core tech stack, and a stats strip that flips in like a scoreboard.
- **Experience:** timeline of roles (Trionova Innovation, Apzzo Technologies) with achievements, a "deep dive" summary, tags and a Tech Stack panel.
- **Projects:** featured project cards with tags and live links.
- **Skills:** grouped skill cards (Core Backend, Databases, Cloud & DevOps incl. CI/CD and GitHub Actions, and more) plus "Build Principles".
- **Contact:** email, phone and LinkedIn cards, and a **Web3Forms** contact form protected by **hCaptcha**.
- **Navigation:** sticky top navbar with smooth scrolling and a Resume link, a mobile menu, and a social sidebar on wide screens.

### 3D and motion effects

| Effect | Where | Trigger |
| --- | --- | --- |
| 3D flip-up headline | Hero name | Page load |
| Scroll reveal: cards rise and un-tilt into place | Experience, Projects, Skills | Scrolling into view |
| Scoreboard flip | Stats strip | Scrolling into view |
| Mouse parallax with layered depth | Hero card group | Mouse movement over the hero |
| Hover tilt with soft glare | Experience, Projects, Skills and Contact cards | Mouse hover |

All effects use CSS 3D transforms through `motion/react`, with no WebGL or extra 3D libraries. They are designed to stay subtle:

- **Mouse-only tilt:** tilt and parallax react only to a mouse, so touch devices get a clean static layout.
- **Reduced motion respected:** with the OS "reduce motion" setting on, the 3D rotations, flips and movement are turned off (`MotionConfig reducedMotion="user"` in `App.tsx`).
- **Cheap to run:** animations update motion values directly instead of re-rendering React components.

### Responsive

The layout has been checked from **320px** phones up to **1920px** desktops with no horizontal scrolling. The hCaptcha widget is scaled down on very narrow screens so the form always fits.

## Tech stack

- **Frontend:** React 19 (TypeScript) and Vite
- **Styling:** Tailwind CSS v4 (theme tokens in `src/index.css`)
- **Animation and 3D:** `motion/react`
- **Icons:** `lucide-react`
- **Contact form:** Web3Forms (`https://api.web3forms.com/submit`) with hCaptcha
- **Hosting:** Netlify, deployed automatically from GitHub

## Project structure

```text
src/
├── App.tsx                  # Page shell: Navbar, Sidebar, sections, Footer, MotionConfig
├── main.tsx                 # React entry point
├── index.css                # Tailwind theme (colors, fonts) and utilities
├── components/
│   ├── Navbar.tsx           # Top navigation and mobile menu
│   ├── Sidebar.tsx          # Social links sidebar (wide screens only)
│   ├── Footer.tsx
│   └── TiltCard.tsx         # Reusable 3D hover-tilt card with glare
├── hooks/
│   └── usePointerTilt.ts    # Mouse-tracking tilt shared by TiltCard and the hero
├── lib/
│   ├── motion3d.ts          # Shared 3D entrance presets: reveal3D, flipUp, flipInView
│   └── utils.ts             # cn() class-name helper
└── pages/                   # One file per section
    ├── Home.tsx
    ├── Experience.tsx
    ├── Projects.tsx
    ├── Skills.tsx
    └── Contact.tsx
public/
├── assets/                  # Project images, logo, favicons, Open Graph image
└── site.webmanifest
netlify.toml                 # Netlify build settings and SPA redirect
```

Most content (experience entries, projects, skills) lives in plain arrays at the top of each page file, so updating text rarely needs layout changes.

## Getting started

**Requirements:** Node.js 18 or newer, and npm.

```bash
npm install
cp .env.example .env    # then add your Web3Forms key to .env
npm run dev
```

The dev server runs at **http://localhost:3000**.

## Environment variables

| Variable | Required | Where it's read | Purpose |
| --- | --- | --- | --- |
| `VITE_WEB3FORMS_ACCESS_KEY` | Yes | `.env` / Netlify | Access key for the contact form ([get one at web3forms.com](https://web3forms.com)) |
| `DISABLE_HMR` | No | Shell only | Run `DISABLE_HMR=true npm run dev` to turn off hot reload |

- **Public by design:** any `VITE_*` variable is bundled into the public site. That is fine for Web3Forms, whose keys are meant to be public, but never put private secrets in `VITE_*` variables.
- **Leave `GEMINI_API_KEY` unset:** `vite.config.ts` contains a leftover `GEMINI_API_KEY` define that no code uses. Anything set there would also end up in the public bundle.
- **Netlify:** `.env` is git-ignored, so set the same variables under **Site configuration → Environment variables**.

## Available scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server on port 3000 |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Type-check with TypeScript (`tsc --noEmit`) |
| `npm run clean` | Delete the `dist/` folder |

## Deployment (GitHub and Netlify)

The site deploys automatically: every push to `main` on GitHub triggers a Netlify build using `netlify.toml`, which runs `npm run build` and publishes `dist/`.

1. Commit and push to `main`, using GitHub Desktop (**Commit to main**, then **Push origin**) or the terminal:
   ```bash
   git add .
   git commit -m "Describe your change"
   git push origin main
   ```
2. In Netlify, open **Deploys** and wait for the new deploy to show **Published**, usually 1–2 minutes.
3. Hard-refresh the live site (**⌘ + Shift + R** or **Ctrl + Shift + R**) to see the update.

The `netlify.toml` redirect sends every path to `index.html`, so client-side routes work on refresh.

**First-time Netlify setup:**
1. Choose **Add new site → Import an existing project → GitHub** and select this repository. The build settings are read from `netlify.toml`.
2. Add `VITE_WEB3FORMS_ACCESS_KEY` under **Environment variables**, then deploy.

## License

See [LICENSE](LICENSE).
