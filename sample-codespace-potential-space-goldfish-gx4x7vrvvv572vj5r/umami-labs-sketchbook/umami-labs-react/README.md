# The Umami Labs — React + Vite (Sketchbook Edition)

Multi-page site. Content, logo and brand assets come from the original `umami-main` project.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Pages (one route per section)
/, /services, /services/:slug (17), /approach, /journey, /industries, /manufacturing,
/marketing, /navigator, /insights, /insights/:slug, /about, /contact, /privacy, /terms

## Customise
- Colours and fonts: CSS variables at the top of `src/styles/global.css` (`--accent`, `--ink`, `--font-display` ...)
- Icons: `src/components/SketchIcons.jsx` (20 hand-drawn icons; `SLUG_ICON` maps services to icons)
- Animations: `src/components/fx.jsx` — SplitText, BlurText, CountUp, Marquee, ScrollProgress,
  magnetic buttons, card tilt + spotlight. All pure React/CSS, no extra dependencies, and they respect reduced-motion.
- Copy: `src/data/*.js`

## Hero jar (scroll animation)
`src/components/JarScroll.jsx` scrubs 94 frames in `public/frames/` (cropped from your video, watermark removed).
Scroll down = lid lifts and sauce rises; scroll up = it plays backwards and closes.
To change the video: re-export frames with
`ffmpeg -i video.mp4 -vf "crop=1120:1080:400:0,scale=640:-1" -c:v libwebp -quality 74 public/frames/f%03d.webp`
and update `FRAMES` / `W` / `H` at the top of `JarScroll.jsx`.

## Admin panel (/admin)
Open http://localhost:5173/admin and log in with the demo account:

- Email: `admin@umamilabs.com`
- Password: `umami@2026`

Every piece of text on the site — menu, footer, hero, all pages, services, industries, journey products,
navigator, insights articles, legal pages — can be edited, added, reordered, duplicated or deleted there.
Click **Save changes** (or Ctrl/⌘ + S) and the website updates immediately, including other open tabs.

- Saved content is written to `cms-data/content.json` by the dev/preview server and is bundled into `npm run build`.
- Change the login with env vars: `ADMIN_EMAIL=… ADMIN_PASSWORD=… npm run dev`.
- Default content lives in `src/content/defaults.js` (built from `src/data/*.js`). "Restore original site" in the admin deletes `content.json`.
- On static hosting without the Vite server, saves stay in that browser only; use Export backup → put the file at
  `cms-data/content.json` → `npm run build` to publish.
