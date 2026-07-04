# llms.txt Generator

A small editor that produces an `llms.txt` file — a proposed convention that points AI
assistants at the most useful pages on your site. Fill in the fields, preview the output live,
then copy or download it and drop it at your domain root (`/llms.txt`).

Built with **React 18 + TypeScript + Vite**.

> Note: `llms.txt` is an emerging proposal, not an official standard, and no major search
> engine acts on it today. It is a cheap, forward-looking experiment.

## Features

- Structured editor: name, one-line summary, optional detail, and unlimited **sections** with
  add/remove **links** (title, URL, note).
- **Live preview** of the generated markdown, always in sync.
- Copy to clipboard or **download** as `llms.txt` (via a Blob, no server).
- Sticky preview panel, responsive layout, automatic dark mode.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build & preview

```bash
npm run build      # type-checks (tsc) then bundles with Vite -> dist/
npm run preview    # serve the production build locally
```

## Deploy

Push to GitHub and **Import** the repo on [Vercel](https://vercel.com/new) (it auto-detects
Vite: build `npm run build`, output `dist`). Or run `npm run build` and host the static `dist/`
folder anywhere (GitHub Pages, Netlify, Cloudflare Pages).

## Project structure

```
src/
├── lib.ts      # pure, framework-free logic (easy to unit-test)
├── App.tsx     # the UI
├── styles.css  # design tokens + light/dark theme
└── main.tsx    # React entry point
```

## License

MIT — see [LICENSE](./LICENSE). Built by Carl · [fallrep.com](https://fallrep.com)

