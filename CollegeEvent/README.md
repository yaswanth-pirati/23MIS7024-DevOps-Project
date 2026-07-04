# TechNova 2026 — College Event Management Website

A complete, responsive, multi-page website for **TechNova 2026**, a national
level technical fest organized by the Department of Computer Science. Built
with plain **HTML5, CSS3 and Vanilla JavaScript** — no frameworks, no build
step, no dependencies.

---

## 📁 Project Structure

```
CollegeEvent/
│
├── index.html          Home page — hero, countdown, events preview, stats, sponsors, testimonials, news
├── events.html         All 8 event tracks with category filtering
├── schedule.html        3-day timeline with day filters
├── speakers.html        Speaker / judge profile grid
├── gallery.html          Filterable photo gallery with lightbox
├── register.html         Registration form with full client-side validation
├── about.html           University, department, mission/vision, committee, FAQ
├── contact.html          Contact form, address, map embed
│
├── css/
│   ├── style.css         Design tokens, layout, components (all core styles)
│   └── responsive.css    Breakpoints for tablet, mobile, small mobile, print
│
├── js/
│   ├── script.js          Navbar, mobile menu, dark mode, countdown, sliders,
│   │                      counters, reveal-on-scroll, filters, lightbox, particles
│   └── validation.js       Registration + contact form validation & success popup
│
├── images/
│   └── favicon.svg
│
└── README.md
```

Photos are pulled from public placeholder services (`picsum.photos`,
`i.pravatar.cc`) so the site works immediately without any image assets of
your own. Swap the `src` attributes for your own photography before going
live.

---

## 🎨 Design System

| Token | Value |
|---|---|
| Navy (background) | `#05070f` → `#0d1330` |
| Royal Blue | `#1e3a8a` |
| Sky Blue | `#38bdf8` |
| White | `#f6f8fc` |
| Accent — Purple | `#7c3aed` |

**Typography**
- Display: `Space Grotesk` — headings, buttons
- Body: `Inter` — paragraphs, UI text
- Mono: `JetBrains Mono` — countdown, eyebrows, stats, timestamps (the site's
  "signature" typographic detail, echoing the Computer Science theme)

All tokens live as CSS custom properties in `:root` inside `css/style.css`,
so re-theming the whole site means editing one block of variables.

---

## ✨ Features Implemented

- Sticky, blur-backed navbar with active-link highlighting
- Mobile hamburger menu
- Dark / light mode toggle
- Animated countdown timer to the fest date
- Typing animation in the hero tagline
- Animated statistic counters (IntersectionObserver-driven)
- Canvas particle background + parallax hero image
- Testimonials slider with dots, arrows and autoplay
- Sponsor logo marquee
- Scroll-reveal animations across every section
- FAQ accordion
- Event, gallery and schedule filtering (vanilla JS, no libraries)
- Lightbox gallery with keyboard navigation (Esc / ←/→)
- Ripple effect on buttons
- Scroll-to-top button
- Full registration form validation: required fields, email, 10-digit phone,
  roll number pattern, dropdowns, radio groups, checkbox — all with inline
  error messages and a success popup on submit
- Newsletter subscribe micro-interaction
- Semantic HTML, ARIA labels, visible focus states, `prefers-reduced-motion`
  support

---

## 🚀 Running the Site

No build tools required. Either:

1. Open `index.html` directly in a browser, **or**
2. Serve the folder locally for the cleanest experience (recommended, since
   some browsers restrict relative fetches over `file://`):

   ```bash
   # Python
   python3 -m http.server 8000

   # or Node
   npx serve .
   ```

   Then visit `http://localhost:8000`.

---

## 🛠️ Customizing

- **Colors / fonts** — edit the `:root` variables at the top of `css/style.css`.
- **Fest date** — update the `data-target` attribute on `.countdown` in `index.html`
  (format: `YYYY-MM-DDTHH:MM:SS`).
- **Events, speakers, schedule, gallery items** — each is a repeated HTML
  block; copy/paste a block and change the text, image `src`, and
  `data-*` attributes used for filtering.
- **Form validation rules** — regex patterns for email, phone and roll number
  live at the top of `js/validation.js`.

---

## ♿ Accessibility & Performance Notes

- Landmarks (`header`, `main`, `footer`), labelled form fields, and ARIA
  attributes on interactive widgets (menu, accordion, lightbox, radio groups)
- Visible keyboard focus outlines on all interactive elements
- Images use `loading="lazy"` and descriptive `alt` text
- Animations respect `prefers-reduced-motion`
- No external JS frameworks — minimal payload, fast first paint

---

Built as a demonstration project. Replace placeholder copy, images, and
contact details with real information before deploying for an actual event.
