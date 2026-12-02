# Environment setup

Never commit `.env` files or Firebase credentials.

## Frontend

Create `.env.local` at the root when you need to override the defaults:

```env
VITE_BACKEND_URL=http://localhost:3001
VITE_BACKEND_ENABLED=true
VITE_AUTH_ENABLED=true
VITE_CHAT_ENABLED=true
VITE_ANALYTICS_ENABLED=true
VITE_PORTFOLIO_ENABLED=true
VITE_SHOW_CHAT_BUTTON=true
VITE_SHOW_AUTH_BUTTON=true
VITE_SHOW_CONTACT_METHODS=true
VITE_GA_MEASUREMENT_ID=
VITE_GOOGLE_CLIENT_ID=
```

In development, the default backend URL is `http://localhost:3001`. In production, the current fallback is `https://portfolio-backed-ll6j.onrender.com`.

Every flag is enabled by default and is only turned off when the value is exactly `false`.

## Backend

Copy the example and replace the values:

```bash
cd backend
cp env.example .env
```

Variables consumed directly by the backend:

```env
PORT=3001
NODE_ENV=development
FIREBASE_PROJECT_ID=
FIREBASE_PRIVATE_KEY=
FIREBASE_CLIENT_EMAIL=
GOOGLE_CLIENT_ID=
```

`FIREBASE_PRIVATE_KEY` may contain line breaks escaped as `\n`. The other variables in `backend/env.example` are useful to configure the full credential on the hosting provider.

## Production

- GitHub Actions: set the repository variable `VITE_GA_MEASUREMENT_ID` for Analytics and `VITE_GOOGLE_CLIENT_ID` for Google sign-in. Analytics only loads after consent.
- Render: configure the Firebase credentials as secrets.
- Do not put `FIREBASE_*` variables in the frontend; anything starting with `VITE_` can be exposed in the bundle.

## Google sign-in

Create an OAuth client of type **Web application** in Google Cloud / Google Auth
Platform. Configure the authorized JavaScript origins: `https://bernardokra.com.br`, `https://www.bernardokra.com.br`
and `http://localhost:5173` for development. Register the policy URL:
`https://bernardokra.com.br/privacy`. Configure audience/testers and the
consent screen according to the app's status on Google.

Use the same public identifier in `VITE_GOOGLE_CLIENT_ID` (frontend, at build
time) and `GOOGLE_CLIENT_ID` (backend, Render). The flow uses the official
Google Identity Services button in a popup; it uses no Client Secret and no
Gmail/Drive access. Without the Client ID, the button is unavailable and password
sign-in remains available.

The backend validates signature, issuer, expiry and audience with `google-auth-library`.
A random five-minute nonce is consumed in a Firestore transaction. Enable a TTL
policy on the `expiresAt` field of the `googleChallenges` collection to clean up
abandoned challenges, and on `sessions` to remove expired sessions. Expiry is
validated by the code even before the TTL removal.

Existing password accounts are not linked automatically by email: the user
keeps signing in with a password. New accounts only get the `user` role;
administrators are set through the existing administrative tools.

Publish the backend before enabling the Client ID in the frontend. Test with a
Google test account: sign-in/sign-up, logout, invalid token, reused nonce and an
existing password account. These real tests depend on the Google configuration
and a test Firestore; they were not run with local mocks only.

## Privacy

The `/privacy` page documents the data used, providers, storage and the channel
for data subject requests. The banner separates required storage from optional
analytics. Declining does not prevent browsing or authentication; revoking clears
accessible analytics cookies and reloads the page to unload the script.

Access, correction and deletion requests are handled through the profile's public
email; there is no automatic deletion of accounts or messages. Before publishing,
confirm that channel, the request handling procedures, provider retention, any
international transfers and the Analytics retention setting. The technical
controls and the text must reflect the real operation; they do not constitute a
legal compliance certification.

References: [Google Identity Services](https://developers.google.com/identity/gsi/web/guides/verify-google-id-token),
[ANPD — cookies](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_orientativo_cookies_e_protecao_de_dados_pessoais),
[LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm).

## Security hardening — 2026-10-05

Sessions live only in frontend memory, end on reload and expire in the backend
after one hour. Older versions are removed from local storage. This reduces
persistence and exposure, but does not make the site immune to XSS: malicious
scripts running on the origin can still act during an active session.
Persistent cookies between GitHub Pages and Render require attention to
third-party cookie blocking; to adopt them, prefer serving frontend and API from
the same site.

The production build adds a Content-Security-Policy to the HTML, including the
route entry copies. Existing inline scripts are allowed by their exact hash;
inline handlers and eval are not allowed. External scripts are limited to
Google Identity Services and Analytics. The API origin comes from VITE_BACKEND_URL.
Changes to external providers require reviewing the policy and testing in the
browser. Every API response gets Cache-Control: no-store. Projects only accept
explicit fields, HTTPS URLs without credentials and bounded sizes; contacts
validate types/sizes and rate-limit submissions per IP. Google sessions stop
authenticating if the identifier linked to the account changes.

New accounts use Google with a verified email. Password sign-up is blocked until
there is an email confirmation service; existing accounts can still sign in with
a password. Configure both Client IDs before offering Google sign-up. The
per-account limit uses Firestore (10 attempts/15 minutes, even across instances),
in addition to the per-IP limit. Configure a TTL on expiresAt in authAttempts.

Routes that read/change contacts and change projects require admin. Profiles
return only explicit fields. Authentication responses are not cached. The
production proxy trusts one hop: validate that count and the received IP in the
Render environment before widening the configuration.

backend/firestore.rules blocks all direct client access. The published rules
were checked on 2026-10-05 and already include that block; anonymous probes of
non-existent documents in users/sessions/chats/messages returned 403.
No user message was read. Firebase Admin ignores these rules: service account
IAM, credential protection and backend authorization remain essential. IAM
permissions were not audited at this stage.

The old set-admin.js script contained a public default password. It was replaced
by the secure setup: PORTFOLIO_ADMIN_PASSWORD must have at least 16 characters,
the password is never printed and an existing account is never replaced
automatically. If the old script was ever run, change that password in Firebase
Authentication and in any app password accounts that reused it; revoke their
sessions. A code change does not change existing passwords or erase Git history.

npm run test:security compiles and runs real HTTP handlers against synthetic
records, covering anonymity, isolation between accounts, admin roles, logout,
expiry, forged tokens and attempt limits. It does not replace real Google tests,
an IAM review or a production security audit.

Publish the fixed backend before the frontend. The old public routes are not
protected just because the local code changed. Reassess old sessions before
deploying: the backend only accepts version 2 sessions, invalidating old tokens.
Every user will need to sign in again. Administrative password sign-in requires
at least 16 characters, blocking historical short passwords.

## Private inbox

The inbox owner is bernardokrac@gmail.com, defined in the backend code in
backend/src/services/chatPolicy.ts. There is no environment variable or API to
change this profile. Access requires a session created by a verified Google
sign-in, with the Google identifier matching the account. Password sign-in and
the admin role do not grant inbox access. This does not promote the account to
administrator of other resources. After updating the backend, sign out and sign
in with Google again to refresh the permissions.

Changing this policy requires access to the backend code and deployment.
Whoever controls the infrastructure, the Firebase credentials or the owner's
Google account remains a trusted authority; protect that access.

Each authenticated user only talks to the owner. The backend ignores recipients
sent by regular users. The owner picks a conversation in /admin/chat or from the
Inbox button and replies to the selected user. Replies are shown to the person
when they open the chat. The authenticated connection `GET /api/chat/events`
sends SSE notices of new messages; the frontend fetches the content through the
same protected routes. The backend only watches the authenticated user's
`chatActivity/{email}` document. Each submission writes the message and both
participants' notices in the same Firestore batch. No new key, dependency or
index is required. The connection closes when the chat is closed, the user signs
out or the tab is hidden, and reconnects on return. Open sessions are
revalidated every 30 seconds. If SSE fails, the conversation keeps polling every
10 seconds and the inbox every 30 seconds. Publishing **both frontend and
backend** is required to enable this behavior on the public site.

Older messages are preserved and associated by sender or recipient. They are
not shared with other users.
