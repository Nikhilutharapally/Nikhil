# Build guide — Mehfil restaurant website

How this project maps to a standard 12-step single-page build. Everything already lives in `index.html`; this file just points you to where each step happened, so you can follow the same process if you extend it or rebuild a section.

## Step 1 — Create project folder
```
mehfil-website/
├── index.html
├── README.md
└── BUILD_GUIDE.md
```
No build tools needed — Tailwind and fonts load from CDN, so this folder is deployable as-is.

## Step 2 — Build the navigation bar
`<nav id="navbar">` near the top of `index.html`. Sticky/fixed to the top, transparent until scrolled (`nav.scrolled` class toggled in the `<script>` via a `scroll` listener), with a hamburger toggle (`#menuToggle` / `#mobileMenu`) for small screens.

## Step 3 — Design the hero section
`<section id="home">`. Restaurant name, tagline, and the signature interactive element — the circular "seal" (`#sealBtn`) that cracks open on click before smooth-scrolling to the menu.

## Step 4 — Add menu categories
`<div id="tabRow">` inside `<section id="menu">`. Nine category tabs (Starters, Salads, Main course veg/non-veg, Biryani, Chinese, Fast food, Drinks, Desserts) driving the `activeCat` filter in JS.

## Step 5 — Create reusable food cards
The `items` array in `<script>` holds every dish as one object (`name`, `desc`, `price`, `veg`, `cat`). The `render()` function turns that array into `.menu-card` HTML — one template, many dishes, so adding a dish is a one-line edit to the array rather than new markup.

## Step 6 — Add search & category filters
`#searchInput` (text match on name/description) and `#vegOnly` (checkbox) combine with the active tab inside `render()` — all three filters run together against the `items` array.

## Step 7 — Add About & Contact sections
`<section id="about">` (story + opening hours) and `<section id="contact">` (phone, email, WhatsApp link, address, social icons).

## Step 8 — Embed Google Map
`<iframe>` inside `#contact` using a Google Maps embed URL. Swap the `q=` query for your own address, or paste an embed URL from Google Maps' "Share → Embed a map."

## Step 9 — Make the site responsive
Tailwind's responsive utilities (`md:`, `sm:`) throughout — grid columns collapse on mobile, the nav becomes a hamburger menu, the category tab row scrolls horizontally on narrow screens.

## Step 10 — Add animations & polish
`.fade-up` class + `IntersectionObserver` (`observeFades()`) reveals cards and sections as they scroll into view. The seal-crack animation and steam-wisp effect are pure CSS transitions/keyframes. All motion respects `prefers-reduced-motion`.

## Step 11 — Test on mobile/desktop
Manually check: hamburger menu open/close, tab filtering, search + veg toggle together, WhatsApp/call/email links, map loads, seal animation, and scroll-spy nav highlighting — at both mobile and desktop widths.

## Step 12 — Deploy
See `README.md` for GitHub Pages, Netlify, and Vercel steps, plus generating a QR code for table cards once it's live.
