# Nuance — Makeup store for every skin tone

A responsive e-commerce front end for a makeup brand, built with **HTML, CSS and vanilla JavaScript** — no frameworks or libraries. Its signature feature is a **shade-matching flow**: shoppers pick their skin tone and undertone, and the whole site adapts — product pages preselect their shade, the shop can filter to their picks, and the cart flags anything that won't suit them.

The design started as a hand-drawn wireframe and was developed into a full UI with a consistent visual system.

**Live demo:** https://USERNAME.github.io/nuance-makeup-store/

![Homepage](docs/screenshots/home.jpg)

---

## Features

**Shopping**
- Product listing with 74 products across six categories (Face, Lips, Eyes, Cheeks, Nails, Tools)
- Category filtering and a "picks for my skin tone" filter
- Product search from the header with live results, ranked by relevance
- Product detail pages with image gallery, shade picker, quantity control and expandable details
- Quick "Add to cart" pop-up from any product card
- Cart drawer with quantity controls, remove, clear all and a running subtotal
- Favourites (heart icon) saved between visits

**Shade matching**
- Three-step flow: skin tone → undertone → matched shade
- 24 complexion shades generated from six skin tones
- Matched shade preselected across the site; mismatched cart items are flagged
- Colour products show their real shades; palettes show a mini palette of their pans

**Interface**
- Fully responsive, from 390px phones to wide desktops
- Reusable carousel component (categories, best sellers / new arrivals, reviews)
- Log in and sign-up pages with client-side form validation
- Accessible by design: semantic HTML, keyboard support, visible focus, ARIA states, `prefers-reduced-motion` respected

| Find your match | Product page | Quick add |
|---|---|---|
| ![Match page](docs/screenshots/match.jpg) | ![Product page](docs/screenshots/product.jpg) | ![Quick add pop-up](docs/screenshots/quick-add.jpg) |

<img src="docs/screenshots/mobile.jpg" alt="Mobile homepage" width="280">

---

## Tech stack

| | |
|---|---|
| Markup | HTML5 (semantic elements, ARIA) |
| Styling | CSS3 — custom properties, Grid, Flexbox, container queries, scroll snap |
| Logic | Vanilla JavaScript (ES6+) |
| State | `localStorage` for cart, favourites and saved shade |
| Fonts | Italiana and Jost (Google Fonts) |

## How it works

- **Data-driven rendering** — all products, categories, shades and reviews live in `js/data.js`. Pages are rendered from that data, so adding a product is a single object, not new HTML.
- **Shared layout** — the header, footer, cart drawer and pop-up are injected by `js/main.js`, so every page uses one copy.
- **One script per page type** — `js/pages.js` reads `<body data-page="…">` and runs only that page's logic.
- **Shade generation** — the 24 complexion shades are calculated by blending each skin tone towards the next deeper one, rather than hard-coded.
- **Storage wrapper** — reads and writes to `localStorage` are wrapped in `try/catch`, so the site still works if storage is blocked.

## Project structure

```
nuance-makeup-store/
├── index.html          Homepage
├── category.html       Shop, categories, search results, favourites
├── product.html        Product detail
├── match.html          Shade-matching flow
├── login.html          Log in
├── signup.html         Create account
├── css/
│   └── styles.css      Design tokens, layout, components, responsive rules
├── js/
│   ├── data.js         Products, categories, skin tones, shades, reviews
│   ├── main.js         Shared UI: header, search, cart, cards, carousel, pop-up
│   └── pages.js        Page-specific logic
├── assets/images/      Product, category and model photography
└── docs/screenshots/   Images used in this README
```

## Run it locally

No build step or install is needed.

1. Clone the repository
   ```bash
   git clone https://github.com/USERNAME/nuance-makeup-store.git
   ```
2. Open `index.html` in your browser — or, in VS Code, right-click `index.html` and choose **Open with Live Server**.

## What I'd build next

- Connect checkout and accounts to a backend (for example Node.js with Stripe)
- Move product data to an API and add sorting and price filters
- Add automated tests for the cart and shade-matching logic

## Notes

Nuance is a fictional brand created for this portfolio project. Product and model photos are used for non-commercial demonstration only.

---

Designed and developed by **Navodya**.
