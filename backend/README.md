# Portfolio Backend

TypeScript Express API for authentication, chat, contact, analytics and portfolio data. Users, sessions and application data are persisted in Firestore.

## Run locally

```bash
npm ci
copy env.example .env
npm run dev
```

In Unix shells, use `cp env.example .env`. The server uses port `3001` by default.

## Scripts

| Command               | Purpose                            |
| --------------------- | ---------------------------------- |
| `npm run dev`         | Runs with reload via tsx           |
| `npm run build`       | Compiles TypeScript into `dist`    |
| `npm start`           | Runs the build                     |
| `npm run lint`        | Lints `src`                        |
| `npm run setup-admin` | Runs the admin creation wizard     |

## Routes

All routes use the `/api` prefix.

- `/health`: service status.
- `/auth`: registration, login and authentication data.
- `/chat`: messages, replies, read receipts and statistics.
  `GET /chat/notifications` returns up to 100 received, unread messages,
  scoped to the authenticated account. `POST /chat/read/:email` accepts
  `{ "messageIds": ["id"] }`: visitors can only confirm replies received in
  their own conversation, and the owner confirms visitors' messages.
  Fetching the history or the notifications does not mark anything as read.
  Notifications and receipts have separate per-account limits so they do not
  consume the history quota.
- `/contact`: contact form messages.
- `/analytics`: page views and statistics.
- `/portfolio`: project CRUD.
- `/security`: logs and statistics restricted to the admin.

See the files in `src/routes` for the current contracts. There is no OpenAPI specification or automated test suite yet.

## Authentication

Protected routes expect `Authorization: Bearer <token>`. Login and registration create a session that lasts seven days; only the SHA-256 hash of the token is persisted in the `sessions` collection. The `x-user-email` header is optional and, when sent, must match the session user.

## Deploy

The current service runs on Render. Set the root directory to `backend`, run `npm ci && npm run build` and start with `npm start`. The required variables are listed in `env.example` and in the root documentation.
