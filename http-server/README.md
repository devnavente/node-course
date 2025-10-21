# http-server

Tiny example HTTP server built with Node's built-in `http` module. This project demonstrates a minimal REST-like API without any framework, serving a small in-memory `friends` collection.

## Features

- No dependencies — uses Node's core `http` module
- Simple routes to list friends or return a single friend by id
- Demonstrates basic request parsing, status codes, and JSON responses

## Requirements

- Node.js 14+ (works with modern Node releases)

## Run

From the `http-server` folder run:

```bash
node index.js
```

The server listens on port `3000` by default. Open `http://localhost:3000` to interact.

## Endpoints

- `GET /friends` — returns JSON array of friend objects
- `GET /friends/:id` — returns the friend object with numeric `id` (e.g. `/friends/1`)

Example using curl:

```bash
# list
curl -i http://localhost:3000/friends

# get friend 1
curl -i http://localhost:3000/friends/1
```
