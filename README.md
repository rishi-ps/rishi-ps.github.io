# rishi-ps.github.io

Personal website of Rishi Sivakumar, built with React and Vite and deployed to GitHub Pages.

## Edit content

All text, projects, experience and links live in [`src/data.js`](src/data.js). The CV is `public/Rishi_CV.pdf` and the photo is `public/rishi-portrait.jpg`.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
One-time setup: in the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.
