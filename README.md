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

The repository includes a Render Blueprint for the API (`render.yaml`) and Vercel build settings (`vercel.json`). Deploy the API from the project root with the Render Blueprint so the shared workspace lockfile is used. Deploy the Vite client from the repository root in Vercel.

1. Push the repository to GitHub and import it into Vercel. Use the repository root as the project root. Deploy once to get the production Vercel origin, such as `https://your-project.vercel.app`.
2. In MongoDB Atlas, create a database user with read/write access to the application database, create or select a cluster, and copy its SRV connection string. Set the database name in the path and URL-encode any special characters in the password. Add the Render service's outbound IP addresses to Atlas **Network Access**; avoid allowing `0.0.0.0/0`.
3. In Render, create a Blueprint from this repository and branch. Set `MONGODB_URI` to the Atlas connection string and `CLIENT_ORIGIN` to the exact Vercel production origin (no trailing slash). Render starts the API with the workspace command and checks `/api/health`.
4. Copy the deployed Render API origin, such as `https://ai-mystery-room-api.onrender.com`, into Vercel's `VITE_API_BASE_URL` environment variable for Production, then redeploy. Set `GEMINI_API_KEY` in Render if generated cases are desired; without it, creation falls back to the prebuilt demo.
5. Confirm `https://<render-service>/api/health` reports `"database":"connected"`. On the Vercel site, create a mystery, open its briefing and evidence room, submit an accusation, and replay it. Set `CLIENT_ORIGIN` to any additional Vercel preview origins only when those previews need API access.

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

All mystery content is fictional and synthetic. CCTV is represented as a simulated text record; image generation is not configured in this MVP. Public API responses are built from explicit allowlisted fields. The culprit, solution, and decisive flags remain server-side until a valid suspect ID is submitted.

## Project layout

```text
client/       React + Vite interface
server/       Express API, Gemini service, validation, MongoDB model, demo fixture
client/public/media/ Locally stored SVG artwork and synthetic evidence illustrations
spec.md       Product and implementation specification
```
