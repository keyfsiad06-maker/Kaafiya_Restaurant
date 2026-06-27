# Kaafiya Restaurant ☕

A fully responsive restaurant website built with **HTML5, CSS3, and vanilla JavaScript**, featuring a live menu loaded dynamically via the **Fetch API**.

## Project Structure

```
kaafiya-restaurant/
│
├── index.html      → Page structure (Navbar, Hero, About, Reviews, Menu, Contact, Footer)
├── style.css       → All styling, color tokens, and responsive breakpoints
├── script.js       → Mobile nav, scroll animations, contact form, Fetch API menu loader
└── README.md       → This file
```

## How to Run

No build step needed — it's a static site.

1. Open `index.html` directly in a browser, **or**
2. Serve it locally for the smoothest experience (some browsers restrict `fetch()` on `file://` URLs):
   ```bash
   npx serve .
   # or
   python3 -m http.server 8000
   ```
3. Visit `http://localhost:8000` (or whichever port your tool prints).

## Features

- **Responsive design** — desktop (4 menu cards/row), tablet (2/row), mobile (1/row)
- **Sticky, blurred navbar** with animated mobile hamburger menu
- **Hero section** with two calls-to-action (Explore Menu / Contact Us)
- **About section** with a "Why Choose Us" feature grid and stats (years, customers, dishes)
- **Reviews section** with star ratings and customer testimonials
- **Menu section** — 8 dishes loaded live from [TheMealDB API](https://www.themealdb.com/api.php), each with image, name, price, and short description, with a skeleton loading state and retry-on-error handling
- **Contact form** with client-side validation and a confirmation alert on submit
- **Footer** with quick links, contact info, and social icons (WhatsApp, GitHub, Facebook, Twitter)
- **Scroll-reveal animations** via `IntersectionObserver`, smooth in-page scrolling, card hover/zoom effects
- Respects `prefers-reduced-motion` for accessibility

## Color Palette

| Role       | Hex       |
|------------|-----------|
| Primary    | `#d97706` |
| Dark       | `#1f2937` |
| Background | `#fff8f0` |
| White      | `#ffffff` |

## Font

[Poppins](https://fonts.google.com/specimen/Poppins) (Google Fonts)

## Notes

- Menu dish images and meal names come from TheMealDB's public API — prices ($12–$28) are assigned locally since the API doesn't provide pricing data.
- The "About" image uses a [Picsum](https://picsum.photos) placeholder — swap the `src` in `index.html` for a real restaurant photo when ready.
- Social and contact links currently point to placeholders (`#`, sample phone/email) — update them with real details before launch.
