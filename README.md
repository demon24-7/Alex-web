# THE FOOL — Portfolio (`Alex-web`)

A minimal, liquid-glass personal portfolio built with **Vanilla HTML, CSS, and JavaScript** in a Dark Obsidian & Ice Silver palette. Zero build steps, ready for instant GitHub Pages deployment.

## Highlights

- **Dark Obsidian & Ice Silver liquid-glass UI** with ambient silver caustic lighting, frosted blur depth, specular edge bevels, and pointer-reactive highlights
- **Sections:** Hero, About (with live Delhi / IST clock), Selected Projects (with interactive detail modal), Technical Skills & Tools, and Contact & Socials
- **Contact Form:** Client-side validated `mailto:` form pre-addressed to `silent.blossom34099@gmail.com` with a one-click Copy Email button
- **Fully responsive** from mobile to desktop, accessible keyboard navigation, and `prefers-reduced-motion` support

## File Structure

```text
Alex-web/
├── index.html          # Semantic HTML5 layout & SEO metadata
├── styles.css          # Obsidian & Ice Silver design system & liquid glass styles
├── script.js           # Easy-to-edit SITE_CONFIG + interactive behaviors
├── assets/             # Bespoke monochrome obsidian & glass visuals
├── .nojekyll           # Direct static serving on GitHub Pages
└── README.md
```

## Updating Content

Open `script.js` and edit the `SITE_CONFIG` object at the top to:
- Add or update projects
- Add future social links (LinkedIn, X, Discord, etc.) by uncommenting or appending entries in `SITE_CONFIG.socials`
- Change contact email or location

## GitHub Pages Deployment

1. Push to the `main` branch of `https://github.com/demon24-7/Alex-web`.
2. In your repository settings, open **Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, pick `main` / `/ (root)`, and save.
