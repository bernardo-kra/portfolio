# Deploy

This file is the source of truth for the project's deployment.

## Main frontend

The main site is published at the root of `https://bernardokra.com.br/` (custom domain, registered at registro.br). The old `https://bernardo-kra.github.io/` address redirects to it.

- Source: the `main` branch of this repository.
- Workflow: `.github/workflows/deploy-root.yml`.
- Target: the `bernardo-kra/bernardo-kra.github.io` repository.
- Vite base: `/`.
- Published branch: `gh-pages` in the target repository.
- Required secret: `ACTIONS_DEPLOY_KEY`, holding the private SSH deploy key.

Every push to `main` runs `npm ci`, `npm run build` and publishes `dist`. The `public/.nojekyll` file prevents Jekyll processing.

The workflow uses Node.js 22 LTS.

### Deploy key setup

Create a dedicated key pair for the deploy, without a passphrase:

```bash
ssh-keygen -t ed25519 -C "portfolio-github-pages" -f ~/.ssh/portfolio_pages_deploy_key -N ""
```

Configure the keys in the repositories:

1. In the `bernardo-kra/bernardo-kra.github.io` repository, open **Settings > Deploy keys**, add the contents of `~/.ssh/portfolio_pages_deploy_key.pub` and enable **Allow write access**.
2. In this project's repository, open **Settings > Secrets and variables > Actions**, create the `ACTIONS_DEPLOY_KEY` secret and paste the full contents of `~/.ssh/portfolio_pages_deploy_key`.
3. In the target repository, configure GitHub Pages to publish the `gh-pages` branch from the root (`/`).
4. Delete both local files after registering the keys.

The private key must never be added to Git. To revoke the deploy, remove the deploy key from the target repository and the secret from the source repository.

## Frontend on Vercel

The root `vercel.json` describes an alternative Vite deploy:

- Build: `npm run build`
- Output: `dist`
- Framework: Vite

Since the site uses `base: '/'`, it must be served at the domain root. Do not configure the `backend` directory for this Vercel project.

## Backend on Render

The frontend points to the production backend at `https://portfolio-backed-ll6j.onrender.com`, configured by the `VITE_BACKEND_URL` repository variable. The configuration lives in `backend/render.yaml`.

Before publishing the frontend, the workflow waits up to ten minutes for a Git
revision on `/api/health` that contains the latest change to the `backend`
directory. Frontend-only changes do not require a new API deploy. Render must be
connected to the `main` branch with automatic deploys enabled. The public
`revision` field comes from `RENDER_GIT_COMMIT`, without exposing credentials.
If the backend does not update, the workflow fails and keeps the previous GitHub
Pages publication.

When creating the service on Render:

- Root Directory: `backend`
- Build Command: `npm ci && npm run build`
- Start Command: `npm start`
- Health Check: `/api/health`

Configure the Firebase credentials listed in [ENVIRONMENT_SETUP.md](./ENVIRONMENT_SETUP.md).

## Validation before deploying

```bash
npm ci
npm --prefix backend ci
npm run build:full
npm run preview
```

Check the home page and the direct routes. The `public/404.html` file provides the route fallback on GitHub Pages.

The build also generates `dist/portfolio/index.html` with the same HTML as the
main entry. This lets the current app be served when the host redirects
`/portfolio` to `/portfolio/`. Before React starts, the entry removes the
trailing slash from the URL with `history.replaceState`, keeping query
parameters and anchors without triggering another HTTP redirect.

If `/portfolio/` still serves an old publication after the deploy, check whether
a project GitHub Pages site is active in the `portfolio` repository and occupying
that path. If so, disable that old publication and keep the main site in the
`bernardo-kra.github.io` repository.

## Notes

- Do not use `/portfolio/` as the base while the target is the root domain.
- Do not publish another GitHub Pages workflow from this repository at the same time.
- The `api/` directory contains Vercel functions independent from the Express backend; review it before any API unification.

## SEO and Google Search Console

Indexable pages live in `src/seo/routes.ts` (title, description and text for
each one). During the build, `build/seoPages.ts` writes one `index.html` per page
(`/portfolio/`, `/pomodoro/` and the rest) with its own title, canonical and
content readable without JavaScript, and generates `sitemap.xml`. To make a new
page appear on Google, add it to that list.

To verify the site in Google Search Console with the "HTML tag" method, copy
only the `content` value of the tag Google shows and create the repository
variable `VITE_GOOGLE_SITE_VERIFICATION` under **Settings > Secrets and
variables > Actions > Variables**. The next deploy injects the
`google-site-verification` tag into every page.
