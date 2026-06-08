# 🦅 RoboHawks — Robotics Team Website

A clean, modern, fully-responsive single-page website for a high school
robotics team. Built with **React + Vite + Tailwind CSS** and animated with
**Framer Motion**. No backend required — all content lives in one editable
data file.

![Stack](https://img.shields.io/badge/React-18-61dafb) ![Vite](https://img.shields.io/badge/Vite-5-646cff) ![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8)

## ✨ Features

- **Single-page app** with smooth anchor-scroll navigation
- **Sticky navbar** with a mobile hamburger menu
- Sections: Hero · About · Projects · Achievements · Competitions · Team · Contact
- Animated **stat counters**, **scroll-reveal** animations, project **modals**
- **Mobile-first** and responsive — looks great on phones
- **Accessible**: keyboard-navigable, focus styles, alt text, reduced-motion support
- **Theme tokens** for one-line color swaps to your team colors

## 🚀 Getting Started

You need [Node.js](https://nodejs.org/) 18+ installed.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

## ✏️ Where to Edit Content

**All site content lives in one file:**

```
src/data/content.js
```

Open it and edit the plain-English objects — team name, number, tagline,
projects, awards, competitions, members, mentors, socials, and the sponsor
callout. Each section is clearly commented. No other code needs to change.

### Swapping images

Image URLs use free [Unsplash](https://unsplash.com) /
[pravatar](https://pravatar.cc) placeholders. To use your own photos:

1. Drop image files into the **`public/`** folder (e.g. `public/robot.jpg`).
2. Reference them in `content.js` as `image: '/robot.jpg'`.

The hero robot image is set directly in `src/components/Hero.jsx` (look for the
`<img>` with a comment) — swap that URL too.

### Changing the colors / theme

Open **`tailwind.config.js`** and edit the `brand` (primary blue/teal) and
`accent` (warm highlight) color scales near the top. Every component reads from
these tokens, so changing them re-themes the whole site instantly. Fonts are
loaded in `index.html` and mapped in the same config under `fontFamily`.

## 🗂️ Project Structure

```
robotics-team/
├── index.html              # HTML entry + Google Fonts
├── tailwind.config.js      # 🎨 THEME TOKENS (colors, fonts) live here
├── src/
│   ├── main.jsx            # React entry point
│   ├── index.css           # Tailwind layers + base styles & utilities
│   ├── App.jsx             # Page composition (section order)
│   ├── data/
│   │   └── content.js      # 📝 EDIT ALL CONTENT HERE
│   └── components/
│       ├── Navbar.jsx      # Sticky nav + mobile menu
│       ├── Hero.jsx
│       ├── About.jsx
│       ├── Stats.jsx       # Animated count-up stat counters
│       ├── Projects.jsx    # Card grid + "Read more" modal
│       ├── Achievements.jsx# Awards timeline
│       ├── Competitions.jsx
│       ├── Team.jsx        # Member cards grouped by sub-team
│       ├── Contact.jsx     # Email, socials, sponsor callout
│       ├── Footer.jsx
│       ├── Section.jsx     # Shared section heading shell
│       └── Reveal.jsx      # Reusable scroll-reveal animation wrapper
└── public/
    └── favicon.svg
```

## 📦 Deploying

The site is fully static. Run `npm run build` and deploy the generated `dist/`
folder to any static host — **Netlify**, **Vercel**, **GitHub Pages**, or
**Cloudflare Pages** all work with zero config.

---

Built with ❤️ for student roboticists. Go Hawks! 🦅
