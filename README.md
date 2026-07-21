# Mehfil — Dum Kitchen, Hyderabad

A single-page scrolling restaurant menu website. Built with HTML5, Tailwind CSS (via CDN), and vanilla JavaScript — no build step, no dependencies to install.

## Project structure

```
mehfil-website/
├── index.html   All markup, styles, and behavior (single file)
└── README.md    This file
```

## Run it locally

Just open `index.html` in any browser — no server required.

For live-reload while editing, you can optionally serve it:

```bash
# Python
python3 -m http.server 8000

# Node
npx serve .
```

Then visit http://localhost:8000

## Customize it

- **Restaurant name / tagline** — edit the `<h1>` and tagline text inside the `#home` section near the top of `index.html`.
- **Menu items** — edit the `items` array near the bottom of the `<script>` tag. Each item is:
  ```js
  {name:"Dish name", desc:"Short description", price:299, veg:true, cat:"starters"}
  ```
  Categories in use: `starters`, `salads`, `veg-main`, `nonveg-main`, `biryani`, `chinese`, `fastfood`, `drinks`, `desserts`.
- **Contact details** — phone, email, WhatsApp number, and address are in the `#contact` section. Update the `tel:`, `mailto:`, and `wa.me` links (replace `919876543210` with your WhatsApp number in international format, no `+` or spaces).
- **Map** — the Google Maps embed URL in `#contact` uses a text query (`q=Banjara Hills, Hyderabad...`). Replace the query with your own address, or swap in an embed URL copied from Google Maps' own "Share > Embed a map" tool.
- **Social links** — Instagram/Facebook URLs are in the footer area of `#contact`.
- **Colors / fonts** — all defined as CSS variables at the top of the `<style>` block (`--maroon-deep`, `--gold`, etc.) and the Google Fonts `<link>` tag.

## Deploy

Any static host works since it's a single HTML file:

- **GitHub Pages** — push this folder to a repo, enable Pages on the `main` branch.
- **Netlify** — drag and drop this folder onto https://app.netlify.com/drop
- **Vercel** — `vercel deploy` from inside this folder (or drag-and-drop on vercel.com/new).

## QR code

Once deployed, generate a QR code pointing at your live URL (e.g. via https://www.qr-code-generator.com) and print it for tables — that's the intended entry point for this layout.
