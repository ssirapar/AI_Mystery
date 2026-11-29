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

   The React app is at http://localhost:5173 and the API at http://localhost:5000/api. The root workspace manages the single `package-lock.json` and shared `node_modules` directory.

For a production client build, run `npm run build`. Start the API with `npm start` from the project root after configuring `server/.env`.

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
