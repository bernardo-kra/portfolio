# Portfolio

Personal portfolio built with React, TypeScript and Vite. The repository also contains an Express backend used for authentication, chat, contact and analytics.

## Requirements

- Node.js 22 LTS
- npm
- Firebase credentials, only to run the backend

## Development

```bash
npm ci
npm run dev
```

The frontend opens at `http://localhost:5173`. To run the frontend and backend together:

```bash
npm --prefix backend ci
npm run dev:full
```

See [ENVIRONMENT_SETUP.md](./ENVIRONMENT_SETUP.md) to configure the `.env` files.

## Scripts

| Command                | Purpose                                  |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | Starts the frontend                      |
| `npm run dev:backend`  | Starts the backend                       |
| `npm run dev:full`     | Starts both processes                    |
| `npm run build`        | Builds the frontend                      |
| `npm run build:full`   | Builds the frontend and backend          |
| `npm run lint`         | Runs static analysis                     |
| `npm run test:tasks`   | Tests task deletion and restoration      |
| `npm run test:neon`    | Tests the Neon Bay mission and tuning    |
| `npm run format:check` | Checks formatting                        |
| `npm run preview`      | Serves the build locally                 |

## Structure

```text
api/                  Simple root-level serverless functions
backend/src/          Express API and Firebase Admin integration
public/               Static files
src/Pages/            Route-loaded pages
src/components/       Components grouped by domain
src/config/           Frontend configuration
src/context/          React contexts
src/hooks/            Shared hooks
src/services/         Service clients
```

The main routes are `/`, `/portfolio`, `/agency`, `/learning`, `/landing`, `/pomodoro`, `/generative`, `/experimental3d`, `/chat` and `/admin/chat`.

The chat tracks incoming messages even while the conversation is closed: the
bell and the floating button show pending notifications. A message is marked as
read only when it is visible and the tab is focused, or through the explicit
action on the bell. Browser notifications are optional and must be enabled by
the user. The site must stay open and connected; there is no Web Push yet while
the site is closed.

The Forma study (`/agency`) is a conceptual agency inspired by editorial design references. The photographs are served locally; credits are in [public/images/forma/CREDITS.md](./public/images/forma/CREDITS.md). See [UX_REVIEW.md](./UX_REVIEW.md) for the interface review and pending manual tests.

The "Behind an interface" study (`/learning`) connects six studios: pixel art with history and SVG, animations with CSS export, visual reading challenges, generative vector backgrounds, a 3D layer diagram and a page builder. The icon and background are shared between the studios and the workbench. The builder lets you edit text, reorder/remove/add blocks (by dragging or with buttons), try different widths and export standalone HTML with the drawings embedded. Progress lasts only for the visit. The workbench lets you try palettes, typography, corners and spacing, reveal the structure, check the button contrast and export CSS variables. Everything works in Portuguese and English, respects reduced motion and stays in memory until you leave or reload. The fonts are local, with [licenses included](./public/fonts/learning/README.md).

Neon Bay (`/experimental3d`) is a three-stage steampunk espionage mission: corporate archive, signal interception and gate control, with extraction and a full restart. The route was kept, but the experience uses SVG and CSS with no video or 3D engine. See [the diagnosis and test script](./src/Pages/Experimental3D/README.md).

## Deploy

The main frontend is published at `https://bernardo-kra.github.io/`. The backend runs on Render and the frontend can also be built by Vercel. The full configuration is in [DEPLOYMENT.md](./DEPLOYMENT.md).

## Conventions

Commit messages follow [Conventional Commits](./COMMIT_CONVENTION.md) and are written in English.
