# Sabri.dev — Mohammed Sabri S

A single-page portfolio for **Mohammed Sabri S**, a freelance web designer and developer in Chennai. The design direction is **Launch**: a modern product-studio look with clean sans-serif type, white cards, soft green accents, and live-site proof. Built with Vite and React, with no backend and no forms.

## Run it locally

```bash
npm install
npm run dev
```

Open the local URL Vite prints in the terminal.

```bash
npm run build
npm run preview
```

The production build is written to `dist/`.

## Before you publish

1. **Email is set.** `src/content.js` uses `sabrisyed3333@gmail.com` for both the displayed address and the `mailto:` link. Change it there if needed.
2. **Add a portrait.** Drop a photo at `public/profile.jpg` (a 4:5 portrait around 1200 × 1500 px works best). Until then, the site shows a designed **MS** card.
3. **Check the live work links.** The Work section lists two real external sites under **Selected work**, plus an **Also shipped** ledger of sectors. Update the copy, sector, URL or screenshot for each in `src/content.js` → `work.projects`, and trim any ledger row that doesn't match your real history.
4. **Replace the sample testimonials.** The two quotes in `src/content.js` are sample copy — swap in approved quotes from real clients.
5. **Check the WhatsApp link.** It opens `wa.me/919444048660` with a prefilled message. Edit `whatsappHref` in `src/content.js` to change the wording.
6. **Check the metadata.** The page title, description, social card tags, fonts and theme colour live in `index.html`.

## Where to edit what

| What | File |
| --- | --- |
| Name, location, phone, email, WhatsApp, hero copy | `src/content.js` → `site` |
| Stats, services, projects, process steps, testimonials | `src/content.js` |
| Playground categories, accents and demo brand | `src/content.js` → `playground` |
| Design-lab directions and palettes | `src/content.js` → `designLab` |
| Page structure, menu, work cards, design lab, reveal effects | `src/App.jsx` |
| Colours, spacing, typography, responsive rules | `src/styles.css` |
| Page title, meta description, fonts, theme colour | `index.html` |

Most content changes only need `src/content.js`.

### Work screenshots

Each work card uses a real screenshot stored locally in `public/work/`:

- `profitmix.jpg`
- `aruvimedicalsystem.jpg`

Keeping the images local means the section loads instantly and never depends on a third-party screenshot service. To refresh or replace one, capture the site at about 1440 × 940 px and save it over the matching file. The filename is set per project with the `image` field in `src/content.js`. If an image is missing, the card falls back to a designed panel with the site's initial and domain, so the layout never breaks.

### Adding another live site

Add an entry to `work.projects` in `src/content.js`:

```js
{
  index: '03',
  domain: 'example.in',
  url: 'https://example.in/',
  image: 'work/example.jpg', // optional — omit to use the designed fallback
  sector: 'Retail · Chennai',
  description: 'One or two lines on what the site had to do.',
  mark: 'E',
}
```

Only list sites you actually built or worked on — every card is labelled **Live** and links out. The **Also shipped** ledger (`work.ledger`) carries the breadth of 30+ launches without naming clients who prefer not to be listed.

### The playground

The **Playground** section (`#playground`) renders a live homepage preview from a brand name, tagline, category and accent. There is no backend:

- State is encoded as base64url JSON in `?preview=` — the copied link reproduces the same preview for anyone who opens it once the site is deployed.
- **Send preview** draws a 1080 × 1350 PNG on a canvas, shares it through the Web Share API where files are supported, and otherwise downloads the image and opens WhatsApp with a prefilled message.
- Category copy, nav labels, accents and the demo brand live in `playground` in `src/content.js`.

### The design lab

The interactive preview in **Process** is driven by `designLab` in `src/content.js`. Each direction supplies a kicker, heading, body and CTA; each palette supplies a background, foreground and accent. Add another direction or palette there and the buttons update automatically. The preview is decorative (`aria-hidden`) and the controls announce changes through a live region.

## Accessibility and motion

- Skip link, visible focus states, semantic section headings and labelled navigation.
- The mobile menu traps focus, closes on Escape or link selection, restores focus to the menu button, and makes the page behind it inert while open.
- Work cards and links announce that external sites open in a new tab.
- Reveal animations, hover lifts and the live status dot respect `prefers-reduced-motion`.
- The colour system is tuned for AA text contrast on light and dark panels.

## Deployment

The build is path-independent (`base: './'` in `vite.config.js`), so the same `dist/` works on a custom domain at the root or on a project URL like `username.github.io/sabri-portfolio/`.

### GitHub Pages

1. Create a **public** repository (for example `sabri-portfolio`) and push this project to `main`.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds with `npm ci && npm run build` and publishes `dist/` on every push.
4. The site appears at `https://<username>.github.io/<repo>/`. Rename the repo to `<username>.github.io` if you want it at the root.

### Custom domain

1. Enter the domain in **Settings → Pages → Custom domain** (this writes a `CNAME` file).
2. At your registrar, point the apex domain at GitHub:
   - `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` for `www` → `<username>.github.io`
3. Wait for DNS to propagate, then tick **Enforce HTTPS**.

### Vercel / Netlify

Import the repository, use build command `npm run build` and output directory `dist`. No base-path change is needed.


## Tech

- React 19
- Vite 8
- Plain CSS (custom properties, Grid, Flexbox)
- No UI framework, no backend, no analytics
