# security

Small example demonstrating HTTPS, Helmet, cookie sessions, and Google OAuth using Passport. The server serves a tiny site and protects a `/secret` route behind authentication.

## Contents

- `server.js` — Express app configured with Helmet, cookie-session, Passport Google OAuth strategy, and an HTTPS server created using local key/cert files.
- `key.pem` / `cert.pem` — self-signed certificate used for local HTTPS development (already included in this project).
- `public/index.html` — small client page with links to login and view the protected secret.

## Prerequisites

- Node.js 16+
- Google OAuth credentials (Client ID and Client Secret) for local testing

## Environment variables

Create a `.env` file in the `security/` folder containing:

```
CLIENT_ID=your-google-client-id
CLIENT_SECRET=your-google-client-secret
COOKIE_KEY_1=any-random-string
COOKIE_KEY_2=another-random-string
```

Make sure the Google OAuth credentials are configured to allow the callback URL `https://localhost:3000/auth/google/callback` (note the HTTPS scheme and port 3000).

## Run

Install dependencies and start the server:

```bash
npm install
npm run server
```

Open https://localhost:3000 in your browser. Because this uses a self-signed certificate, the browser will show a security warning — accept the warning for local development.

## Routes

- `GET /` — serves the demo HTML page
- `GET /auth/google` — start Google OAuth flow
- `GET /auth/google/callback` — OAuth callback
- `GET /auth/logout` — log out
- `GET /secret` — protected route that requires authentication

## Security notes

- The included `key.pem`/`cert.pem` are self-signed and suitable for local development only — do NOT use them in production.
- Use strong, random values for cookie signing keys and keep client secrets out of version control (use environment variables or a secrets manager).
- Helmet sets useful HTTP headers but review them for your security posture before deploying.

## Troubleshooting

- If you see `ERR_CERT_AUTHORITY_INVALID`, add an exception in your browser for the local certificate or use a proper dev certificate (mkcert) to avoid warnings.
- Ensure your Google OAuth client has the correct redirect URI (https://localhost:3000/auth/google/callback).
