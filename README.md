# ASH HORROR — Official Website (`@ash_horror.x`)

A dark, cinematic horror entertainment website built with **React 19**, **Vite 8**, and **Tailwind CSS v4** for the YouTube channel [Ash X HORROR (`@ash_horror.x`)](https://www.youtube.com/@ash_horror.x).

## Features

- **Cinematic Hero Section** — Full-bleed haunted mansion & fog-shrouded forest artwork, layered CSS volumetric fog drift, subtle rising ash & ember canvas, glowing `ASH HORROR` title, and `ENTER THE DARKNESS` CTA.
- **Featured Horror Stories** — Real HD vertical posters sourced directly from the channel's 3 live YouTube Shorts with an in-page **Video Theater Modal** (`youtube-nocookie.com` embeds, ESC/arrow keyboard navigation, and direct YouTube links).
- **Latest Episodes** — Streaming-platform style episode list (`EP. 03` down to `EP. 01`) plus an honest `EP. 04 — Coming Soon` alert slot linked to the real subscribe URL.
- **Horror Story Universe** — Interactive 6-category archive (*Yakshini Stories*, *Chudail Stories*, *Haunted Village*, *Paranormal Activities*, *Mystery & Suspense*, *3D Cartoon Horror Stories*) with expandable detail panel.
- **Optional Ambient Soundscape** — Pure Web Audio API procedural horror drone & distant wind (strictly **OFF by default**; zero external audio files required).
- **Responsive Design & Polish** — Desktop-only animated crimson cursor, brief skippable preloader, scroll-reveal animations, 35mm film grain overlay, responsive mobile drawer, reduced-motion support, and SEO/Open Graph meta tags.
- **Contact & Social Section** — Verified YouTube links (Channel, Shorts, Community Tab), one-click Copy Channel URL button, and a validated story-submission/contact form.

## How to Add a New YouTube Video or Short

Open `src/data/stories.js` and paste a new object at the **top** of the `STORIES` array:

```js
{
  id: 'YOUR_YOUTUBE_ID',          // From youtube.com/shorts/ID or youtube.com/watch?v=ID
  episode: 'EP. 04',
  title: 'Your Full Horror Story Title',
  shortTitle: 'Short Display Title',
  description: 'One chilling sentence teasing the twist without spoiling it.',
  category: 'yakshini',           // 'yakshini' | 'chudail' | 'haunted-village' | 'paranormal' | 'mystery' | '3d-horror'
  categoryLabel: 'Yakshini Stories',
  views: 'New',
  format: 'Short',                // 'Short' | 'Episode'
  language: 'Hindi',
  featured: true,
}
```

Watch URLs, embed URLs, and thumbnails are generated automatically. You can also add Instagram, X, or Telegram links to `SOCIAL_LINKS` in the same file.

## Local Development

```bash
npm install
npm run dev      # Start local dev server
npm run lint     # Run oxlint
npm run build    # Build production bundle into dist/
npm run preview  # Preview production build
```
