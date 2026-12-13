# SiteGround Node.js Example: To-Do App

A tiny to-do app for learning how to deploy on [SiteGround Node.js hosting](https://world.siteground.com/nodejs-hosting).

- **Frontend:** React, built with Vite (`src/`)
- **Backend:** Express (`server.js`). It serves a small REST API and the built frontend from `dist/`.
- **Storage:** none. To-dos live in a JavaScript array in server memory, so they are **cleared whenever the server restarts or is redeployed**. No database is used.

## How it fits together

```
Browser ──> Express (server.js)
              ├── /api/*  → in-memory to-do list
              └── /*      → React app from dist/ (made by `npm run build`)
```

| Route | What it does |
|---|---|
| `GET /api/health` | `{ ok: true, uptime }`, a quick check that the app is running |
| `GET /api/todos` | List all to-dos |
| `POST /api/todos` | Add a to-do. Body: `{ "text": "..." }` |
| `PATCH /api/todos/:id` | Set done or not done. Body: `{ "done": true }` |
| `DELETE /api/todos/:id` | Delete a to-do |

The server listens on `process.env.PORT`, or on 3000 if that isn't set.

## Run locally

Needs Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev        # Express on :3000 + Vite on :5173 (open http://localhost:5173)
```

In dev mode, Vite forwards `/api` requests to Express (see `vite.config.js`).

To try it the way the server will run it:

```bash
npm run build      # creates dist/
npm start          # open http://localhost:3000
```

## Deploy to SiteGround

1. Push this repo to GitHub.
2. In **Site Tools → Node.js**, create a new project and choose **Import from GitHub**. Pick this repo and the `main` branch.
3. Build settings:
   - **Framework preset:** Express (or a custom Node.js app)
   - **Node version:** 22 (anything 20.19+ works)
   - **Package manager:** npm
   - **Build command:** `run build` (SiteGround puts `npm` in front of it)
   - **Use lock file from repository:** on. This runs `npm ci` with the committed `package-lock.json`.
4. Deploy, then watch the build output in **Node.js → Logs**.
5. Open the project's temporary domain. Check `/api/health` first, then the app itself.

After that, every push to `main` rebuilds and redeploys the app automatically.

### Notes

- `vite` and `@vitejs/plugin-react` are in `dependencies`, not `devDependencies`. SiteGround builds the app on the server, and this keeps the build working even if its install step skips dev packages.
- If SiteGround asks for a start command or entry file, use `npm start` or `server.js`.
- Since data is only in memory, a restart or redeploy clears the list. That is expected. Adding a database is a good next step.
