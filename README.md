<<<<<<< HEAD
# Tropic Co. — Property Management

> Elevated coastal living. Diamond-tier hospitality. Cinematic tropical escapes.

A world-class, production-ready luxury property management website built with React, Vite, Tailwind, Framer Motion, GSAP and Lenis smooth scrolling. Designed to feel like a multi-million-dollar tropical hospitality brand and configured out of the box for **GitHub Pages** deployment.

---

## ✨ Highlights

- 🎬 **Cinematic dark-mode UI** with emerald + gold + coral luxury palette
- 🌴 **Layered visual scenes** (no external imagery required — ships standalone)
- 🪞 **Glassmorphism** floating navbar, cards & overlays
- ✨ **Diamond particles**, floating gradient blobs, gold shimmer typography
- 💎 **GSAP-driven** character-stagger hero reveal
- 🎯 **Framer Motion** scroll-triggered reveals on every section
- 🌊 **Lenis smooth scrolling** synced with GSAP ticker
- 📱 **Fully responsive** (mobile, tablet, desktop, ultrawide)
- 🚀 **GitHub Pages-ready** (relative base path + 404 SPA fallback)
- ♿ **Reduced-motion accessibility** built in

---

## 🛠️ Tech Stack

| Layer       | Choice                          |
| ----------- | ------------------------------- |
| Framework   | React 18 + Vite 5               |
| Styling     | TailwindCSS 3 + custom CSS vars |
| Animation   | Framer Motion + GSAP            |
| Scrolling   | Lenis                           |
| Icons       | Lucide React                    |
| Typography  | Cormorant Garamond + Manrope + Fraunces + JetBrains Mono |
| Deployment  | gh-pages                        |

---

## 🚀 Quick Start

### 1. Install

```bash
npm install
```

### 2. Run locally

```bash
npm run dev
```

Then open <http://localhost:5173>.

### 3. Build for production

```bash
npm run build
```

The optimized bundle lands in `dist/`.

### 4. Preview the production build

```bash
npm run preview
```

---

## 🌍 GitHub Pages Deployment

This project is **pre-configured** for GitHub Pages. Two deployment styles are supported:

### Option A — Project Page (most common)

If you push to a repo named `tropic-co` and your GitHub username is `you`, the site will live at:

```
https://you.github.io/tropic-co/
```

1. Push this folder to a new GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "Initial luxury commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

2. The `vite.config.js` is already set with `base: './'`, which makes all asset URLs **relative**. This works for any repo name without modification — no need to hardcode `/repo-name/`.

3. Deploy:
   ```bash
   npm run deploy
   ```

   This will:
   - Run `npm run build`
   - Push the `dist/` folder to a `gh-pages` branch via the `gh-pages` package

4. In your GitHub repo settings: **Settings → Pages → Source → `gh-pages` branch → `/ (root)`** → Save.

5. Visit `https://<your-username>.github.io/<your-repo>/`.

### Option B — Custom domain / user site

If deploying to `<username>.github.io` (a user/organization root site) or a custom domain:

1. In `vite.config.js`, change:
   ```js
   base: '/'
   ```

2. Add a `CNAME` file in `public/` containing your custom domain if applicable.

3. Run `npm run deploy` as usual.

### One-time gh-pages setup

The `gh-pages` package is already in `devDependencies`. If you ever see an authentication issue, ensure you have push rights to the repo (HTTPS or SSH).

---

## 📁 Project Structure

```
tropic-co/
├── public/
│   ├── favicon.svg        # luxury diamond+palm logo mark
│   └── 404.html           # GitHub Pages SPA fallback
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # floating glass nav + mobile menu
│   │   ├── Hero.jsx          # cinematic fullscreen hero
│   │   ├── About.jsx         # philosophy + cinematic villa scene
│   │   ├── Services.jsx      # 6 luxury service cards
│   │   ├── Properties.jsx    # featured villas (6 cards)
│   │   ├── Experience.jsx    # day-in-the-life timeline
│   │   ├── Testimonials.jsx  # carousel + press strip
│   │   ├── Contact.jsx       # luxury inquiry form
│   │   ├── Footer.jsx        # minimal luxury footer
│   │   ├── Logo.jsx          # diamond+palm gold logo
│   │   └── Loader.jsx        # animated loading screen
│   ├── hooks/
│   │   └── useLenis.js       # smooth scroll + GSAP integration
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css             # design system + utilities
├── index.html
├── vite.config.js            # GitHub Pages-aware
├── tailwind.config.js        # full luxury design tokens
├── postcss.config.js
└── package.json              # incl. predeploy/deploy scripts
```

---

## 🎨 Design System

Defined in `tailwind.config.js` and `src/index.css`:

| Token        | Usage                          |
| ------------ | ------------------------------ |
| `abyss-*`    | Deep ocean black backgrounds   |
| `emerald-*`  | Brand gradient & glow          |
| `gold-*`     | Luxury metallic accent         |
| `coral-*`    | Neon highlight glow            |
| `ivory`      | Soft white text                |
| `font-display` | Cormorant Garamond (headline)|
| `font-sans`  | Manrope (body)                 |
| `font-mono`  | JetBrains Mono (labels)        |
| `.glass`     | Glassmorphism                  |
| `.text-gold-shimmer` | Animated gold shimmer  |
| `.btn-luxe` / `.btn-luxe-primary` | Buttons |

---

## ⚙️ Customization

- **Brand colors** — edit `tailwind.config.js` → `theme.extend.colors`.
- **Fonts** — swap the `<link>` in `index.html` and font families in `tailwind.config.js`.
- **Phone / email / address** — edit `src/components/Contact.jsx` and `src/components/Footer.jsx`.
- **Featured properties** — edit the `properties` array in `src/components/Properties.jsx`.
- **Services** — edit the `services` array in `src/components/Services.jsx`.

---

## 📜 Scripts

```json
{
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

---

## ⚖️ License

Crafted for Tropic Co. Use, adapt, and elevate.
=======
# Tropic-Co-Property-Management
Tropic-Co-Property-Management
>>>>>>> 8036a5da15397934280f7730be8f996749ec935d
