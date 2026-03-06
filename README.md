# Portfolio Website (React + Tailwind + Vite)

A responsive portfolio website template built with React, Tailwind CSS, and Vite.

## Features

- Modern responsive UI
- Sticky navbar with name
- Hero introduction section
- Projects section with 3 example cards
- Hover animations on project cards
- Resume download button
- GitHub Pages deployment setup

## Getting started

```bash
npm install
npm run dev
```

## Build and preview

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Update the `base` field in `vite.config.js` if your repository name differs from `Portfolio_Website`.
2. Run:

```bash
npm run deploy
```

This publishes the contents of `dist/` to the `gh-pages` branch.


## Deploy on GitHub (recommended: GitHub Actions)

1. Push this repository to GitHub.
2. Keep `vite.config.js` `base` as `/Portfolio_Website/` if your repo name is `Portfolio_Website` (change it if your repo has a different name).
3. In GitHub: **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
4. Push to `main` (or run the workflow manually from the **Actions** tab).
5. Your live site will be available at:
   - `https://<your-username>.github.io/Portfolio_Website/`

The workflow file is at `.github/workflows/deploy.yml` and will build with Vite then publish `dist/` to GitHub Pages.
