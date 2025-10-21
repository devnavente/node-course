# performance-intro

Small demo project showing Node process concurrency and the differences between blocking the event loop, clustering, and using worker threads / PM2.

## Contents

- `server.js` — example using the `cluster` module to fork worker processes (one per CPU). The worker processes run an Express server on port 3000.
- `pm2-server.js` — an example server you can start with PM2 in clustered mode (`-i max`) to see process scaling.
- `threads.js` — a small demo using `worker_threads` to run CPU-bound work off the main thread.

## Install

```bash
npm install
```

## Run

Start the cluster example (uses `cluster` inside the script):

```bash
node server.js
```

Start the PM2 example (requires PM2 installed locally or globally):

```bash
npm run pm2
# or
npx pm2 start pm2-server.js -i max
```

Run the worker threads demo:

```bash
node threads.js
```

## What to test

- Open `http://localhost:3000/` — response will include the process id that handled the request.
- Open `http://localhost:3000/timer` — this endpoint runs a blocking `delay` loop for 9 seconds to simulate a CPU-bound request. When clustering or using PM2, concurrent requests will be handled by separate worker processes; without clustering, the main event loop is blocked and other requests will wait.

## Notes

- `delay()` uses a busy-wait loop intentionally to demonstrate blocking behavior — don't use this pattern in production.
- PM2 is a production process manager; the `pm2` script in `package.json` demonstrates starting multiple instances for horizontal scaling.
- `worker_threads` allows CPU-bound tasks without blocking the event loop and can be combined with a job queue for heavy processing.
