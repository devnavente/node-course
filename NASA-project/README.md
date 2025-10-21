# NASA Project

Small full-stack demo that allows users to schedule launches to visit habitable exoplanets.

Built with a React frontend and an Express/MongoDB backend. It's organized as a simple monorepo with `client/` and `server/` subprojects and helper scripts at the root.

## Contents

- `client/` — React front-end (Create React App)
- `server/` — Express API and data models (connects to MongoDB)

## Prerequisites

- Node.js 18+ (recommended)
- MongoDB connection (local or remote). Set `MONGO_URL` in `.env` inside `server/`.

## Quick start (development)

From the project root you can run both client and server in parallel:

```bash
npm run watch
```

This runs the server watch script and the React dev server concurrently (see `package.json` scripts). By default the server listens on port `8000` and the React dev server on `3000`.

You can also run each part separately:

Server (from `server/`):

```bash
npm run watch --prefix server
# or
npm start --prefix server
```

Client (from `client/`):

```bash
npm start --prefix client
```

## Environment

Create a `.env` file inside `server/` with at least:

```
MONGO_URL=mongodb+srv://[MONGO_USER]:[MONGO_PASSWORD]@nasa-project.cl9gnfr.mongodb.net/?retryWrites=true&w=majority&appName=NASA-project

```

The server `start` script will connect to MongoDB and preload launch/planet data before listening.

## API overview

The server exposes REST endpoints under the configured port (default `8000`). Notable routes (see `server/src/routes`):

- `GET /planets` — returns available target planets
- `GET /launches` — list all launches
- `POST /launches` — schedule a new launch
- `DELETE /launches/:id` — abort (delete) a launch by ID

Use `curl` to test endpoints:

```bash
curl -i http://localhost:8000/planets
curl -i http://localhost:8000/launches
```

## Build and deploy

To build the client and copy artifacts into `server/public` then start the server:

```bash
npm run deploy
```

For clustered server runs (PM2):

```bash
npm run deploy-cluster
```

## Testing

Run server tests from `server/`:

```bash
npm test --prefix server
```

## Notes and suggestions

- The server uses `cors` and `dotenv` and connects to MongoDB via Mongoose. Ensure a proper `MONGO_URL` is set for local development. Alternatively, you can set `MONGO_USER` and `MONGO_PASSWORD` instead.
- The client uses React 17 with `react-scripts`; during production builds the client's output to `server/public`.
- If you change API ports, update `client/src/hooks/requests.js` to point to the correct `API_URL`.
- Add more robust error handling and request validation for production use.

## Directory reference

```
NASA-project/
  client/    # React frontend
  server/    # Node/Express backend
  package.json  # root scripts to run both
```
