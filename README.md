# Basava Lingaiah B M — DevOps Portfolio

A dark-themed, glassmorphic single-page portfolio built with pure HTML5, CSS3, and vanilla JavaScript — no frameworks, no build step.

## Project Structure

```
portfolio/
├── index.html          Main single-page site (all sections)
├── css/
│   ├── style.css        Design tokens, layout, components, animations
│   └── responsive.css   Tablet & mobile breakpoints
├── js/
│   └── script.js         Nav, cursor, typing effect, counters, skill bars,
│                          project filter, form validation, particles
├── images/
│   └── profile.jpg       Profile photo (used in Hero)
├── assets/
│   └── resume.pdf         Downloadable resume (Download Resume buttons)
└── README.md
```

## How to Run

No build tools or servers required.

1. Unzip the folder.
2. Double-click `index.html` to open it in any modern browser.

Optional (recommended for the smoothest local experience — some browsers restrict `fetch`/module features on `file://`):

```bash
# Python 3
cd portfolio
python3 -m http.server 8080
# then visit http://localhost:8080
```

or with Node:

```bash
npx serve .
```

## Sections

Hero · About · Skills (tabbed, animated bars) · Experience (timeline) · Projects (filterable cards) · Education · Certifications · Achievements · Resume download · Contact (validated form) · Footer.

## Features

- Dark glassmorphic theme with the brief's palette (`#0f172a`, `#111827`, `#38bdf8`, `#6366f1`)
- Signature animated CI/CD pipeline strip (Build → Test → Deploy → Monitor) in the hero
- Typing animation, animated counters, animated skill bars
- Scroll progress bar, scroll-spy navigation, sticky navbar, back-to-top button
- Custom cursor, ambient particle background, mouse glow via cursor ring
- Project filter by tag, tabbed skills, validated contact form with inline errors + toast
- Fully responsive (desktop / laptop / tablet / mobile), no horizontal scroll
- Respects `prefers-reduced-motion`; visible keyboard focus states
- Semantic HTML, lazy-loaded images, SEO meta tags

## Customizing

- **Colors / fonts**: edit the `:root` variables at the top of `css/style.css`.
- **Content**: all copy lives directly in `index.html`, organized by section with HTML comments.
- **Resume file**: replace `assets/resume.pdf` with an updated PDF (same filename) to keep the download buttons working.
- **Profile photo**: replace `images/profile.jpg` (same filename), ideally a square-ish crop for best framing.

## Tech Notes

- Fonts loaded from Google Fonts (Space Grotesk, Inter, JetBrains Mono) — requires an internet connection when opening the page. To go fully offline, download the font files and swap the `<link>` tags in `index.html` for local `@font-face` rules.
- All icons are inline SVG — no icon library dependency.
- No `localStorage`/cookies are used anywhere.
