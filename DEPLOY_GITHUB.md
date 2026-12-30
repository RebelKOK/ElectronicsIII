# GitHub Pages Deployment Guide

This project compiles cleanly into a standalone static site inside `dist/` with relative asset paths (`base: './'`) and a `public/.nojekyll` marker so GitHub Pages serves all assets directly on any repository subpath.

## Option 1 — Deploy via `gh-pages` branch (Recommended)

```bash
npm install
npm run build
npx gh-pages -d dist
```

Then in your GitHub repository: **Settings → Pages → Build and deployment → Branch: `gh-pages` / `/ (root)` → Save**.

## Option 2 — Deploy via GitHub Actions

Add `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  build-and-deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - id: deployment
        uses: actions/deploy-pages@v4
```

## Offline & Math Rendering Note

KaTeX CSS, fonts, and JS are bundled locally by Vite inside `dist/assets/`, so all equations render reliably with zero CDN dependencies.
