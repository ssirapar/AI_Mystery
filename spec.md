AI Mystery Room — SDD Specification
Document status: Single Source of Truth (SSOT) | Version: 1.0 | Updated: 29 October 2026
Audience: Codex, developers, reviewers
Stack: MongoDB, Express.js, React.js, Node.js, Google Gemini API
1. Product Overview
AI Mystery Room is a single-player mystery-solving web application. A user enters a short fictional scenario. The backend uses Google Gemini to create a fictional investigation with a hidden culprit, suspects, a coherent timeline, and synthetic clues. The user examines the evidence and selects the person they believe is responsible. The server evaluates the choice against the stored canonical solution and reveals an explanation supported by evidence.

Core principle — fair-play mystery: the culprit must be determinable from the evidence shown. Never change the culprit after generation, reveal the solution before the guess, or rely on facts that were not presented to the player.
Main user journey
1. Open the landing page and enter a scenario.
2. Optionally choose genre, difficulty, tone, and suspect count.
3. Create the mystery; the server asks Gemini for structured case data and validates it.
4. Read the briefing, inspect suspect profiles, and explore evidence.
5. Select a suspect and submit an accusation.
6. See correct/incorrect feedback, the canonical solution, explanation, key evidence, and any red-herring explanations.
7. Review evidence, replay the same case, or create another mystery.
2. Goals and Scope
MVP goals
- Create a fictional mystery from a user-provided premise.
- Generate 3–5 suspects, exactly one culprit, motive, method, timeline, 5–10 evidence items, and a solution explanation.
- Keep solution fields server-side until the user submits a valid guess.
- Render evidence using appropriate UI: chat transcript, document, witness statement, image, access log, and CCTV-style record.
- Generate synthetic text and evidence concepts with Gemini.
- Evaluate the final choice deterministically on the server.
- Persist cases in MongoDB; include a demo mystery if Gemini is unavailable.
- Provide responsive UI, validation, errors, and setup instructions.
Out of scope for MVP
- Accounts, authentication, multiplayer, leaderboard, payments, social sharing.
- Real-world criminal investigations or accusations about real people.
- Training/fine-tuning an LLM.
- Real WhatsApp integration or use of real private messages.
- Guaranteed forensic authenticity.
- Actual generated video clips. CCTV is a clearly labeled simulated card with camera label, timestamp, scene description/transcript, and optional AI-generated stills. Real video generation is a later enhancement.
- Advanced graph editor or unrestricted drag-and-drop board.
3. Pages and UI Requirements
3.1 Landing / Create Mystery
- Product title and short explanation.
- Scenario textarea required, 30–1,000 characters.
- Genre: Classic Detective, Heist, Missing Item, Cyber Mystery, Workplace Mystery, Other.
- Difficulty: Easy, Medium, Hard.
- Suspect count: 3, 4, or 5; default 4.
- Tone: Serious, Lighthearted, Noir.
- Create Mystery button, example-prompt button, validation, loading state.
3.2 Case Briefing
- Case title, spoiler-free briefing, status badge, suspect cards (name, role, public description, optional generated portrait).
- Button to enter Evidence Room.
- Never send culprit ID, motive secret, solution explanation, or hidden evidence flags to the browser before a valid guess.
3.3 Evidence Room
- Evidence list grouped/filtered by All, Messages, Documents, Images, CCTV, Witness Statements, Other.
- Evidence detail panel with title, type, content, source label, and timestamp where known.
- WhatsApp-style messages are fictional chat UI, not a real WhatsApp integration or official export.
- CCTV-style evidence is a synthetic simulation, not real footage.
- Show generated images only if they actually exist; otherwise show a clearly labeled placeholder.
- Clues can reference one another by stable evidence IDs or titles.
- Button to proceed to Suspect Selection.
3.4 Suspect Selection
- Show suspects neutrally and equally.
- Require one suspect selection and confirmation.
- Prevent duplicate submissions while evaluating.
- Server verifies the selected suspect belongs to this case.
- After submission, reveal correct/incorrect result, culprit, motive, method, timeline, explanation, decisive clues, and red herrings.
3.5 Results
- “Case Solved” or “Not Quite” result state.
- Explain why the selection is right/wrong.
- Cite 2–5 evidence items by stable ID/title.
- Explain red herrings if included.
- Include a fairness note confirming decisive facts were present in the evidence.
- Actions: Review Evidence, Replay Same Mystery, Create New Mystery.
Global states
- Loading/generating, error/retry, invalid form, empty optional image, result, mobile responsive navigation.
- Progress messages are informational; do not show fake percentages or claim a stage occurred unless it actually did.
4. Functional Requirements
- FR-01 Input validation: trim scenario and enforce 30–1,000 characters; return clear errors.
- FR-02 Generation: Gemini returns a structured JSON package containing title, spoiler-free briefing, 3–5 suspects, exactly one culprit, motive, method, timeline, 5–10 evidence items, 3+ decisive clues, optional explainable red herrings, solution explanation, and optional image prompts.
- FR-03 Consistency: validate IDs, counts, references, timestamps, and schema. If invalid, retry once with a repair prompt; if still invalid, show controlled error or demo option.
- FR-04 Secret isolation: use explicit public DTO serializers. Never return the solution or server-only decisive flags before a valid guess. CSS hiding or client state is not security.
- FR-05 Synthetic evidence:
  - Messages: generated fictional sender, text, timestamps; render as a chat transcript.
  - Witness statements: fictional statement and source metadata.
  - Documents/access logs: fictional record text and timestamps.
  - Images: use a Gemini image-capable model only if configured and available; otherwise use a labeled placeholder. Never claim an image was generated if it was not.
  - CCTV: simulated clip card with camera label, timestamp, description/transcript, optional still frames. No actual video required for MVP.
  - Mark generated evidence as fictional/synthetic in UI and exports.
- FR-06 Evidence exploration: users can inspect all evidence; canonical solution is immutable from the client.
- FR-07 Guess: validate selected suspect ID and ensure it belongs to the case.
- FR-08 Evaluation: compare guess to stored culprit ID; do not ask an LLM to decide correctness. Reveal solution only after valid submission.
- FR-09 Replay: reset the play state but preserve the same case, culprit, and evidence.
- FR-10 Demo fallback: provide one fixed fictional mystery; clearly label it as a prebuilt demo when Gemini is unavailable.
- FR-11 Errors: handle missing key, provider error/rate limit, timeout, malformed JSON, database error, unknown case; never show keys or stack traces.
- FR-12 Accessibility: semantic headings, labeled fields, keyboard controls, focus styles, readable contrast, responsive layouts.
5. Non-Functional Requirements
- Security: Gemini key stays in server environment variables.
- Privacy: use fictional scenarios; do not request real private messages or personal data.
- Reliability: demo fallback and controlled errors.
- Performance: show a progress state; generation may take 10–30 seconds, with no hard guarantee.
- Determinism: a generated case’s culprit and evidence never change on refresh/replay.
- Maintainability: separate UI, API routes, Gemini service, prompt templates, validation, and serialization.
- Cost control: limit scenario length/evidence count; avoid unnecessary model calls; optional image generation must not block case creation.
- Traceability: every decisive claim in the solution maps to existing evidence IDs.
- Safety: all characters, chats, events, and recordings are fictional and must not be presented as real evidence.
6. Technical Architecture
Stack
- MongoDB: persist cases and canonical solution.
- Mongoose: schema and data access.
- Express.js / Node.js: REST API, validation, Gemini calls, guess evaluation.
- React.js + Vite: responsive interface.
- Google Gemini API: mystery generation and synthetic text. Image generation is optional and model-capability dependent.
- CSS: styling.
Request flow
1. React sends scenario/options to Express.
2. Express validates input.
3. Gemini generates structured mystery data.
4. Server validates and, if needed, repairs output once.
5. Server stores canonical case in MongoDB.
6. Server returns public DTO only.
7. React renders briefing, suspects, evidence.
8. User submits suspect ID.
9. Server compares it to stored culprit ID.
10. Server returns result and solution reveal.
Suggested repository layout
ai-mystery-room/
  client/src/
    components/
    pages/
    services/api.js
    styles/
    App.jsx
    main.jsx
  server/src/
    models/MysteryCase.js
    routes/mysteries.js
    services/gemini.js
    services/mysteryValidator.js
    prompts/mysteryPrompt.js
    fixtures/demoMystery.js
    middleware/errorHandler.js
    index.js
  server/.env.example
  docs/AI_Mystery_Room_SDD_Spec.md
  README.md
7. Data Model
MysteryCase
- _id: MongoDB ObjectId
- title, scenario, genre, difficulty, tone, briefing
- suspects[], evidence[], timeline[]
- solution: private server-only object
- generationSource: gemini or demo
- status: active or solved
- createdAt, updatedAt
Suspect
- id: stable unique ID within case
- name, role, publicDescription
- portraitPrompt optional
- portraitUrl optional only if a generated asset truly exists
Evidence
- id: stable unique ID within case
- title
- type: message, witness_statement, document, image, cctv, access_log, other
- summary, content (type-specific structured data)
- eventTime: ISO timestamp or null
- sourceLabel
- decisive: server-only boolean until reveal
- relatedSuspectIds[] optional
- assetStatus: not_needed, pending, generated, placeholder, failed
- assetUrl optional
Private Solution
- culpritId, motive, method, explanation
- decisiveEvidenceIds[]
- redHerringExplanations[]
- fairnessCheck
Security rule: do not spread/serialize the full MongoDB document to public responses. Use explicit allowlisted public fields.
8. Gemini Integration
- Use Google's supported Gemini SDK/API from Node.js backend.
- Configure model names in .env; verify model availability/capabilities at implementation time.
- Prefer structured/schema-constrained output if supported; otherwise parse and validate JSON with Zod/Joi.
- Prompt Gemini to create fictional content, stable IDs, one culprit, coherent timeline, 3+ decisive clues, 5–10 evidence items, spoiler-free briefing, explainable red herrings, and a solution citing existing evidence IDs.
- Tell Gemini not to add facts in the final explanation that do not appear in the evidence.
- Validate: JSON, required keys, 3–5 suspects, one valid culprit ID, 5–10 evidence items, unique IDs, valid references, timestamps, and fair-play logic.
- Missing key/provider error: show demo fallback and setup guidance.
- Malformed JSON: retry once with repair prompt, then fail gracefully.
- Optional image generation failure must not prevent case creation.
Environment variables
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/ai_mystery_room
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=your_configured_text_model
GEMINI_IMAGE_MODEL=your_configured_image_model_if_available
CLIENT_ORIGIN=http://localhost:5173
Never commit .env.
9. API Contract
All routes are prefixed with /api.
GET /health
Return service status and database connectivity, no secrets.
POST /mysteries
Request:
{
  "scenario": "A valuable prototype vanished from a locked design studio after the launch rehearsal.",
  "genre": "workplace_mystery",
  "difficulty": "medium",
  "suspectCount": 4,
  "tone": "serious"
}
Return 201 and public DTO only.
GET /mysteries/:id
Return public briefing, suspects, and evidence. Never return private solution before a valid guess.
POST /mysteries/:id/guess
Request:
{ "suspectId": "suspect_2" }
After server-side evaluation, return:
{
  "correct": false,
  "selectedSuspectId": "suspect_2",
  "solutionReveal": {
    "culpritId": "suspect_4",
    "motive": "...",
    "method": "...",
    "explanation": "...",
    "decisiveEvidenceIds": ["evidence_1", "evidence_4"],
    "redHerringExplanations": [],
    "fairnessCheck": "..."
  }
}
This reveal is returned only after a valid guess. Confirm selected suspect belongs to the case.
POST /mysteries/:id/replay
Reset play status without regenerating or changing the culprit/evidence.
POST /mysteries/demo
Return fixed demo mystery clearly labeled as prebuilt demo.
Error shape
{ "error": { "code": "VALIDATION_ERROR", "message": "Scenario must be between 30 and 1000 characters." } }
Use 400 validation, 404 unknown case, 429 provider limit where appropriate, 500 unexpected errors.
10. Frontend Design
- Modern detective room style: charcoal/dark surfaces, restrained purple/blue accents, strong contrast, clean typography.
- Suspect and evidence cards with distinct treatments for chat, documents, images, and CCTV.
- Responsive desktop grid and mobile stacked layout.
- Disable creation while generating; preserve scenario input after errors.
- Require confirmation before accusation.
- Clearly distinguish public clues from solution reveal.
- No fake progress percentages.
- Visible keyboard focus and reduced-motion support.
11. Acceptance Criteria / Definition of Done
All P0 items must pass:
1. Client/server dependencies install and app starts with documented commands.
2. User can submit a scenario and create a Gemini-generated case.
3. Demo fallback works without Gemini credentials.
4. Case contains 3–5 suspects, 5–10 evidence items, one culprit, timeline, solution.
5. Solution is absent from all pre-guess public API responses.
6. User can inspect multiple evidence types.
7. User can submit a suspect selection.
8. Server evaluates the guess against stored culprit ID.
9. Result explains the answer and cites existing evidence IDs.
10. Refresh/replay does not change the case solution.
11. No keys or private solution appear in browser bundle, local storage, or pre-guess network responses.
12. UI works on desktop and mobile.
13. README documents environment setup, commands, and demo mode.
14. No critical console errors in the main journey.
12. Priorities
P0 — Deadline-critical
- Scenario form/options
- Gemini generation and schema validation
- Public/private solution separation
- Suspect cards and evidence room
- Synthetic messages, documents, witness statements, CCTV-style text records
- Deterministic accusation evaluation
- Solution reveal with evidence references
- MongoDB persistence
- Demo fallback and error handling
- Responsive UI and README
P1 — If P0 is stable
- Gemini-generated stills/portraits where supported
- Evidence filters/search
- Better timeline visualization
- Exportable result summary
- Replay same mystery
- Unit tests for validators and routes
P2 — Future
- Actual AI-generated video clips
- Interactive evidence relationship graph
- User accounts and saved history
- Scoring, hints, audio evidence, shareable cases, multiplayer
13. Test Plan
Functional
- Reject blank/too-short/overlong scenario.
- Generate case with valid options.
- Validate suspect/evidence counts and references.
- Submit valid guess and reject unknown suspect ID.
- Confirm solution absent from pre-guess response.
- Confirm solution stays fixed after refresh/replay.
- Confirm demo works without Gemini key.
Failure
- Missing Gemini key, provider timeout/rate limit, malformed JSON, database unavailable, unknown case ID, invalid body.
Demo script
1. Open app and load example premise.
2. Generate four-suspect mystery.
3. Read briefing.
4. Inspect all evidence and identify at least two key clues.
5. Submit a suspect.
6. Review explanation and evidence references.
7. Refresh and confirm case persists unchanged.
8. Demonstrate demo mode if Gemini is unavailable.
14. Codex Implementation Contract
Treat this file as the single source of truth. Before coding:
1. Inspect the existing repository; identify what already exists.
2. Read this entire spec and map P0 requirements into a concise implementation plan.
3. Implement in small, testable stages; preserve working code.
4. Separate UI, API routes, Gemini service, validation, prompt templates, and private-solution serialization.
5. Never expose the solution before a valid guess.
6. Do not assume a Gemini model supports image/video generation; verify capability and use fallbacks.
7. Run builds/tests after each stage and fix errors before continuing.
8. Keep README and setup commands aligned with actual implementation.
9. If a requirement conflicts with this spec, ask before silently changing behavior.
10. If time is short, complete P0 and document deferred P1/P2.
11. At completion, report implemented requirements, tests run, limitations, and exact run commands.
Precedence rule: This specification overrides assumptions in generic starter code or earlier prompts. If product behavior changes, update this document first, then implement the change.