# AI Mystery Room

A single-player fictional investigation game. Create a premise, inspect synthetic evidence, accuse a suspect, and receive an evidence-backed reveal. Gemini generation is optional; the fixed demo works without credentials.

## Requirements

- Node.js 22 or newer and npm
- MongoDB for persistent cases (local or hosted)
- A Gemini API key for generated cases; without one, case creation falls back to the prebuilt fictional mystery

## Setup

1. Install all root, client, and server dependencies from the workspace root:

   ```sh
   npm install
   ```

2. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI`, `GEMINI_API_KEY`, and optionally `GEMINI_MODEL`. Never commit `.env`.

   The client uses the Vite `/api` development proxy by default. If the API runs at a different origin, copy `client/.env.example` to `client/.env.local` and set `VITE_API_BASE_URL` to that origin, for example `http://localhost:5000`.

3. Start MongoDB, then run both apps:

   ```sh
   npm run dev
   ```

   The React app is at http://localhost:5173. Check the API and database status at http://localhost:5000/api/health; the `/api` base path itself is not a page. The root workspace manages the single `package-lock.json` and shared `node_modules` directory.

For a production client build, run `npm run build`. Start the API with `npm start` from the project root after configuring `server/.env`.

## Production deployment

The repository includes a Render Blueprint (`render.yaml`) and Vercel build settings (`vercel.json`). The code is already pushed to the `main` branch of GitHub. Follow these steps to deploy it:

1. **Create the Vercel frontend.** Import `ssirapar/AI_Mystery` from GitHub into Vercel. Set the Root Directory to the repository root (`.`), not `client`; the checked-in Vercel config uses the shared root lockfile and builds `client/dist`. Deploy once and note the resulting production origin, for example `https://your-project.vercel.app`.
2. **Prepare Atlas.** Use an active cluster and a database user with the `readWrite` role scoped to the database named in your connection string. Under **Network Access**, add your local IP for local development. After Render creates the API service, also add the outbound IP ranges shown in that Render service's settings. Do not use `0.0.0.0/0` for routine access.
3. **Create the Render API.** In Render, choose **New → Blueprint**, connect this GitHub repository and the `main` branch, and apply `render.yaml`. Enter `MONGODB_URI` from Atlas and set `CLIENT_ORIGIN` to the exact Vercel production origin (no trailing slash). Add `GEMINI_API_KEY` in Render if you want generated cases; it is optional because the app can use its built-in demo.
4. **Allow Render to reach Atlas.** In the Render service settings, copy its outbound IP ranges into Atlas **Network Access** and wait for the service to reconnect. The API retries transient MongoDB connection failures; production health checks return HTTP 503 until Atlas is connected. The Render health check uses `/api/health`.
5. **Connect Vercel to Render.** In Vercel → Project → Settings → Environment Variables, set `VITE_API_BASE_URL` to the Render API origin, for example `https://ai-mystery-room-api.onrender.com` (no trailing slash). Apply it to Production and redeploy.
6. **Test production.** Confirm `https://<render-service>/api/health` returns `"database":"connected"`. On the Vercel website, create a mystery, open its briefing and evidence room, submit an accusation, then replay or create another case. Add exact Vercel preview origins to Render's comma-separated `CLIENT_ORIGIN` only if preview deployments need API access.

Never commit `.env` files or put secrets in Vercel's `VITE_` variables. Only the public API origin belongs in `VITE_API_BASE_URL`; database and Gemini credentials belong in Render's secret environment settings. The free Render service may spin down while idle, so its first request after inactivity can be delayed.

## Demo mode

Choose **Try the prebuilt demo** on the landing page. If the Gemini key is missing or the provider is unavailable, normal case creation also falls back to the same clearly labeled demo mystery. Demo cases use temporary memory storage when MongoDB is not connected and will not survive a server restart. Configure MongoDB for persistent cases.

## API

- `GET /api/health` — service and database status
- `POST /api/mysteries` — validate a premise and generate a case
- `POST /api/mysteries/demo` — create the fixed demo
- `GET /api/mysteries/:id` — public case briefing and evidence
- `POST /api/mysteries/:id/guess` — evaluate a case suspect and reveal the solution
- `POST /api/mysteries/:id/replay` — reset play state while retaining the same case

## Client source structure

```text
client/src/api/           API request helpers and mystery endpoints
client/src/components/    Shared layout, evidence, investigation, and suspect UI
client/src/hooks/         Browser session persistence hooks
client/src/pages/         Home, setup, briefing, evidence, accusation, and result screens
client/src/styles/        Global visual styles
client/src/test/          Shared test setup
```

Run the EvidenceCard component test with `npm test` from the repository root.

All mystery content is fictional and synthetic. CCTV is represented as a simulated text record; image generation is not configured in this MVP. Public API responses are built from explicit allowlisted fields. The culprit, solution, and decisive flags remain server-side until a valid suspect ID is submitted.

## Project layout

```text
client/       React + Vite interface
server/       Express API, Gemini service, validation, MongoDB model, demo fixture
client/public/media/ Locally stored SVG artwork and synthetic evidence illustrations
spec.md       Product and implementation specification
```
