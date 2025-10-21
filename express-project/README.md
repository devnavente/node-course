# Express Project

Small example Express application that serves static files, renders Handlebars views and includes simple JSON API routes for `friends` and `messages`.

## Features

- Express server (v5) with Handlebars (`hbs`) view engine
- Static assets served from `public/`
- JSON API routes:
  - `GET /friends` and `GET /friends/:id`
  - `GET /messages` and `POST /messages` (see `routes/` for details)
- Development watcher with `nodemon`

## Project layout

```
express-project/
  server.js            # main server entry
  package.json
  routes/              # API route handlers
  controllers/         # business logic for routes
  models/              # simple in-memory data
  public/              # static assets (images, css)
  views/               # Handlebars templates
```

## Requirements

- Node.js 18+ recommended

## Install

From the `express-project` folder:

```bash
npm install
```

## Run (development)

```bash
npm run watch
# or
node server.js
```

The server listens on port `3000` by default. Open http://localhost:3000 in your browser.

## Available routes

- GET / -> renders the home Handlebars view (`views/index.hbs`)
- GET /friends -> returns JSON array of friends
- GET /friends/:id -> returns a single friend by id
- GET /messages -> returns messages view
- POST /messages -> accepts JSON body to add a message

## Notes & recommendations

- This project uses `type: "commonjs"` in `package.json` and CommonJS `require()` imports.
- Data is stored in memory (no database). Restarting the server resets data.
- If you see requests for `/favicon.ico` from the browser, either add a `public/favicon.ico` file or handle the route in `server.js`.
- For production, add proper error handling, input validation, and persistent storage.
