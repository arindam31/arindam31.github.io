# Project details

A portfolio website created with React and TypeScript.

## Quickstart
- Clone repo.
- Install dependencies and run the dev server from the root:
  ```bash
  npm install
  npm run dev
  ```

Other useful commands:
```bash
npm run lint    # ESLint
npm run build   # production build into dist/
npm run preview # serve the production build locally
```

## Deployment
Deployment is automatic: every push to `master` runs [.github/workflows/deploy.yml](.github/workflows/deploy.yml), which builds the site and publishes `dist/` to GitHub Pages.

In the repo settings → Pages, set **Source** to **GitHub Actions**.

The workflow also copies `index.html` to `404.html` so that client-side routes (e.g. `/work`, `/blogs/<slug>`) work when opened directly or refreshed.
