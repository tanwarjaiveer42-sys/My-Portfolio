# Jaiveer Tanwar — 3D Interactive Portfolio

An award-worthy, cinematic 3D portfolio built with **React + Vite**, **Three.js
/ React Three Fiber**, **GSAP**, **Framer Motion**, and **TailwindCSS**.

---

## ✨ Features

- Full-screen 3D hero with a custom GLSL-shader distorted core, floating
  geometric shapes, ambient particles, animated lights, bloom post-processing,
  and mouse-driven camera parallax
- Four video-backed sections (Hero, About, Projects, Contact) with
  blur + gradient overlays for readability
- Floating glassmorphism navbar with scroll-progress bar and active-section
  indicator
- Interactive skill spheres with hover glow, rotation, and animated progress rings
- Premium project cards with real-time 3D tilt, animated gradient borders,
  and category filtering
- Vertical animated experience/education timeline
- Contact form with floating labels, wired for **EmailJS**
- Custom cursor, magnetic buttons, animated loading screen, back-to-top,
  infinite marquee footer
- Lenis smooth scroll synced with GSAP ScrollTrigger-style ticking
- Fully responsive (mobile, tablet, desktop), reduced-motion friendly,
  keyboard-accessible focus states

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Add your assets (see the README in each folder for details)
- `public/videos/` — 4 background videos (`hero-bg.mp4`, `about-bg.mp4`, `projects-bg.mp4`, `contact-bg.mp4`)
- `public/projects/` — project screenshots (`project-01.jpg` … `project-06.jpg`)
- `public/resume/` — your resume PDF (`Jaiveer_Tanwar_Resume.pdf`)

### 3. Run the dev server
```bash
npm run dev
```
Then open `http://localhost:5173`.

### 4. Build for production
```bash
npm run build
npm run preview   # preview the production build locally
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/          # Navbar, Footer, Page composition
│   ├── sections/        # One folder per page section
│   │   ├── hero/
│   │   ├── about/
│   │   ├── skills/
│   │   ├── projects/
│   │   ├── experience/
│   │   └── contact/
│   ├── three/           # All Three.js / R3F components + GLSL shaders
│   │   └── shaders/
│   └── ui/               # Reusable primitives (buttons, cards, cursor, etc.)
├── data/                 # Editable content: profile, skills, projects, experience
├── hooks/                # Custom hooks (Lenis, mouse, scroll progress, counters)
├── styles/               # Global CSS (Tailwind layers + custom utilities)
├── App.jsx
└── main.jsx
```

---

## ✏️ Customization Guide

### Update your info
Everything personal lives in `src/data/`:
- `profile.js` — name, title, email, phone, social links, resume path
- `skills.js` — skill list with proficiency percentages
- `projects.js` — **replace the 6 placeholder projects with your real ones**
- `experience.js` — work history, education, achievement stats

### Wire up the contact form (EmailJS)
1. Create a free account at [emailjs.com](https://www.emailjs.com/)
2. Create an Email Service and Email Template
3. Open `src/components/sections/contact/Contact.jsx`
4. Replace the three constants near the top:
   ```js
   const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
   const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
   const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
   ```
   Until you do, submitting the form will simulate success in the console
   without sending a real email, so the UI is fully demoable either way.

### Change colors / fonts
Design tokens live in `tailwind.config.js` under `theme.extend.colors` and
`theme.extend.fontFamily`. The core palette:

| Token      | Hex       | Usage                          |
|------------|-----------|----------------------------------|
| `void`     | `#05070D` | Page background                  |
| `violet`   | `#6E5AFF` | Primary accent / gradients       |
| `cyan`     | `#3DD2FF` | Secondary accent / highlights    |
| `lavender` | `#A78BFA` | Tertiary accent                  |
| `mist`     | `#F5F3FF` | Primary text color               |

---

## 🛠 Tech Stack

React 18 · Vite 5 · Three.js · @react-three/fiber · @react-three/drei ·
@react-three/postprocessing · GSAP 3 · Framer Motion · TailwindCSS 3 ·
Lenis · React Icons · EmailJS

---

## 📦 Deployment

This is a static Vite build — deploy the `dist/` folder to **Vercel**,
**Netlify**, **GitHub Pages**, or any static host.

```bash
npm run build
# upload the generated dist/ folder
```

---

Built for **Jaiveer Tanwar**, Full Stack Developer.
GitHub: https://github.com/tanwarjaiveer42-sys
LinkedIn: https://www.linkedin.com/in/jaiveer-tanwar-912288331
