# The Bajo Field Guide

A responsive, one-page travel guide to Labuan Bajo, Komodo National Park and Flores. Built as static HTML, CSS and JavaScript with no build step, third-party runtime service or external image dependency.

## Open locally

Extract the ZIP and open `index.html` in a modern browser. For the best local experience, serve this folder with a static HTTP server, for example:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish

Upload the contents of this folder to a static host such as GitHub Pages, Netlify or Cloudflare Pages. No backend environment variables are required.

## Contents

- `index.html` — semantic page content, navigation and metadata
- `styles.css` — responsive editorial design and interaction states
- `data.js` / `app.js` — listings, trip ideas, photo attributions, search and category filters
- `assets/images/` — locally bundled photographs of real places
- `IMAGE_CREDITS.csv` — photographer, licence, source and image-resizing notes
- `manus-routes.json` — single-page Preview route manifest

Photographs are from Wikimedia Commons under the licences listed beside the images and in `IMAGE_CREDITS.csv`. Business information and trip ideas are informational only: verify current routes, opening hours, rules, prices, safety conditions and availability with local authorities or providers before departure. Sample itineraries are not booking offers.
