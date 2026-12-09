# How I worked

- **How I started:**
  - Uploaded the assignment brief to Claude first to plan the stack and generate a clean starter structure (`CLAUDE.md`, Next.js App Router, Vercel AI SDK, Groq, and a separate booking endpoint).
  - Because Claude could not browse `greedyadventures.com` directly, I captured a full-page PDF of the live homepage and fed it back so package prices, destinations, and copy in `lib/data.ts` came from what was actually on the site (flagging mismatched prices across cards with `VERIFY` instead of guessing).
  - Moved the starter project into Antigravity IDE to install dependencies, run it locally, and debug real environment and integration issues.

- **How I planned & iterated (real dead ends and fixes):**
  1. **Dependency resolution:** `npm i` hit an `ERESOLVE` conflict because `react@19.0.0` was pinned while `@ai-sdk/react` requires `^18 || ~19.0.1 || ~19.1.2 || ^19.2.1`. Bumped `react`, `react-dom`, and `next` to patched compatible releases.
  2. **Client hydration bug:** Running `npm run dev` hit a hydration mismatch on `<html>` caused by the LanguageTool browser extension injecting attributes before React hydrated; added `suppressHydrationWarning` on root elements in `app/layout.tsx`.
  3. **Chat debugging:** Discovered three separate issues behind the silent chat failure—`.env.local` had not been created (the key was sitting in `.env.example`), `llama-3.3-70b-versatile` returned `404 model_not_found` on Groq so the model was switched to `openai/gpt-oss-120b`, and `Chat.tsx` was silently hiding `error` and `submitted` states from `useChat()`.
  4. **Answer formatting & hallucination control:** Raw Markdown asterisks and collapsed newlines made replies hard to read, `listPackages` returned all 4 tandem cards even when asking about a single destination, and `reasoningEffort: "low"` caused the model to invent unreturned details. Added a structured JSX text/list parser in `Chat.tsx`, added a `query` filter to `listPackages`, removed low reasoning effort, and tightened the system prompt.
  5. **Real media & homepage fidelity:** Pulled the real photos, country flags, and plane-door reel videos from `greedyadventures.com` into `public/` and aligned the homepage grid, cards, reels, blog section, `Nervous? Good. Ask away.` banner, and dark footer to match the live site screenshots while obeying `CLAUDE.md` rules (no orange, violet, CSS gradients, or sparkle icons).
  6. **Build vs. dev cache collision:** Running `next build` while `next dev` was still running corrupted `.next/`, triggering `SegmentViewNode` / `__webpack_modules__[moduleId] is not a function` until `.next` was cleared and `next dev` restarted cleanly.

- **System guiding the AI:**
  - [`CLAUDE.md`](../CLAUDE.md): pins stack rules (Next.js App Router, AI SDK v5, Groq), keeps all facts isolated in `lib/data.ts`, forbids the model from writing to the DB, enforces design constraints (no orange/violet/gradients/sparkle icons), and requires logging prompts to `ai-log/prompts.md`.
  - Antigravity IDE + built-in `modern-web-guidance` skill (used for CSS layout, responsive grids, typography, and safe UI patterns).

- **Why the code is structured this way:**
  - **Single source of truth (`lib/data.ts`):** All packages, destinations, media, FAQs, and handoff copy live in one typed file so the model never invents prices or policies.
  - **Tool-grounded generation (`app/api/chat/route.ts`):** The LLM calls typed tools (`listPackages`, `showMedia`, `searchFaq`, `proposeBooking`, `handoffToHuman`) and `Chat.tsx` renders rich UI cards from tool outputs rather than plain text.
  - **Human-confirmed writes (`app/api/bookings/route.ts`, `lib/db.ts`):** `proposeBooking` only renders a confirmation card; saving only happens via a Zod-validated `POST /api/bookings` call after the user picks a date, enters their name and WhatsApp number, and clicks **Confirm booking**.
