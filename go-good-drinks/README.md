# Go Good Drinks — Cinematic Landing Page

A luxury, full-screen, scroll-driven cinematic landing page built for **Go Good Drinks** — a premium healthy beverage brand. The site feels like a luxury product film playing in the browser, powered by lightweight vanilla technologies and fluid scroll animations.

---

## 🌟 Key Features

1. **Fullscreen Video Hero**: An immersive 100vh header displaying the brand tagline overlaid on top of a dynamic product film, featuring soft parallax zoom scroll logic.
2. **Text Reveal Manifesto**: Large typography revealing word-by-word with custom GSAP scroll staggering, followed by a self-drawing organic horizontal line.
3. **Product Spotlight**: Pin-scroll controlled container featuring a high-end transparent glass bottle layout with interactive statistics ("0g Sugar", "100% Natural", etc.) that activate sequentially.
4. **Horizontal Flavour Carousel**: Desktop-pinned slide-track that showcases 4 unique botanical flavors ("Arctic Mint", "Wild Berry", "Golden Ginger", "Pure Citrus") matching rich background hues with spin and slide staggers.
5. **Textured Quote**: Large italic quote block showing vertical scroll parallax over a low-opacity textured back-video.
6. **Animated Counter Mission**: A grid highlighting key brand stats ("100% Real", "98% Glass", etc.) that count up dynamically when entering the screen view.
7. **CTA Footer with Floating Particles**: Beautiful footer containing shop actions and custom navigation overlaid on a procedurally floating particle field.

---

## 📁 File Structure

```text
go-good-drinks/
├── index.html        # Semantic, SEO-optimized HTML base
├── style.css         # Modern, mobile-first design system with CSS custom properties
├── main.js           # GSAP & ScrollTrigger setup, particle system, and loaders
├── package.json      # Vite dev configuration
└── assets/
    ├── video/
    │   └── go-good-hero.mp4   # Centered cinematic brand product video
    └── images/
        ├── spotlight_bottle.png     # Green elixir bottle image
        ├── flavor_arctic_mint.png    # Mint flavor image
        ├── flavor_wild_berry.png     # Berry flavor image
        ├── flavor_golden_ginger.png    # Ginger flavor image
        └── flavor_pure_citrus.png    # Citrus flavor image
```

---

## 🛠️ Quick Start & Setup

### Requirements
Ensure you have **Node.js** (v16+) installed.

### 1. Installation
Navigate to the project folder and install standard dependencies:
```bash
cd go-good-drinks
npm install
```

### 2. Run Locally
Launch the local Vite server:
```bash
npm run dev
```
Open the local URL displayed in the terminal (usually `http://localhost:5173`) in your web browser.

### 3. Production Build
To test the optimized compilation bundle:
```bash
npm run build
npm run preview
```

---

## 🎭 Animations Details (GSAP CDN)

The project leverages:
* **GSAP Core**: Tweening parameters for coordinate mappings.
* **ScrollTrigger**: Scroll syncing controls, pinned sections, and custom horizontal slider scrubbing.
* **Procedural Particles**: Lightweight, performance-friendly particles generated on canvas/DOM in `main.js`, avoiding heavy external JSON configs.
* **Vanilla Split Word Utility**: Clean programmatic string splits for character staggers without requiring paid plugins.
