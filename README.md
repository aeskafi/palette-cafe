# Palette Café — Interactive Coffee Shop Menu ☕🥐

[![Next.js](https://img.shields.io/badge/Next.js-16.2.9-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.0-EA4C89?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Tests](https://img.shields.io/badge/tests-4%20passed-brightgreen?style=flat-square)](https://github.com/aeskafi/CafeMenu)
[![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

**Palette Café** is an interactive, tactile, booklet-style digital menu designed for modern coffee shops, artisan bakeries, and boutique bistros. It merges editorial print design aesthetics with rich web interactivity, Web Audio synthesizer soundscapes, smooth book-flipping animations, and real-time ordering simulation.

---

## ✨ Features

- **📖 Tactile Booklet Experience:** Dual-page editorial magazine layout on desktop with smooth page-flipping transitions powered by Framer Motion.
- **🔊 Synthesized Web Audio Soundscapes:** Zero external MP3 dependencies — procedural Web Audio API synthesizers create page-flip parchment rustles, barista counter dings, and haptic clicks.
- **☕ 5 Curated Menu Collections:**
  - *Artisanal Brunch:* Quiches, avocado toasts, egg scrambles, breakfast burritos.
  - *Sweet Desserts:* New York cheesecake, tiramisu, berry pavlova, panna cotta, molten chocolate lava cake.
  - *Specialty Coffee:* Single-origin house espresso, velvety lattes, cappuccinos, cold brew, affogatos.
  - *Teas & Infusions:* Ceremonial Uji matcha, spiced chai, loose-leaf earl grey, chamomile calm.
  - *Fresh Bakeries:* Hand-laminated French croissants, cinnamon rolls, wild blueberry scones, fudgy brownies.
- **🔍 Instant Search & Tag Filter:** Search across descriptions, calories, prices, and dietary tags (*Vegetarian*, *Vegan*, *Gluten-Free*, *Signature*).
- **🛒 Interactive Order Flow & Progress Tracker:** Add customized items with size selection and kitchen notes, view live subtotal and tax calculation, and experience order status progression with celebratory canvas confetti.
- **🌓 Light / Dark Editorial Atmosphere:** Warm parchment café ambiance with instant high-contrast dark room switching.
- **📱 Responsive Single-Page Reader:** Automatically adapts to a streamlined single-page mobile booklet on phones and tablets.

---

## 🛠️ Technology Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router & Turbopack)
- **UI Library:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Micro-Interactions:** [canvas-confetti](https://www.npmjs.com/package/canvas-confetti)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Audio:** Zero-dependency Web Audio API procedural synthesis
- **Testing:** Node.js native test runner (`node:test`)

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ (recommended Node.js 22+)
- npm 10+

### Installation

```bash
# Clone the repository
git clone https://github.com/aeskafi/CafeMenu.git
cd CafeMenu

# Install dependencies
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Assurance & Build

```bash
# Run automated tests
npm test

# Run ESLint validation
npm run lint

# Build production bundle
npm run build

# Start production server
npm run start
```

---

## 📁 Repository Structure

```text
├── src/
│   └── app/
│       ├── components/
│       │   └── Sketches.tsx    # Hand-drawn SVG illustration vectors
│       ├── data/
│       │   └── menu.ts         # Menu items database with nutrition & pricing
│       ├── utils/
│       │   └── audio.ts        # Procedural Web Audio API sound synthesizers
│       ├── globals.css         # Tailwind directives & paper grain textures
│       ├── layout.tsx          # Root layout & typography
│       └── page.tsx            # Main interactive booklet application
├── tests/
│   └── menu.test.mjs           # Node.js automated test suite
├── package.json
├── tsconfig.json
└── README.md
```

---

## 👤 Author & Curator

**Arham Eskafi (ارحام اسکافی)**
*Rapid MVP Specialist & Tech Nomad*

- 🌐 Website: [arham.dev](https://arham.dev)
- 🎥 YouTube: [Walk Cook Live (@walkcooklive)](https://youtube.com/@walkcooklive)
- 🐙 GitHub: [@aeskafi](https://github.com/aeskafi)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
