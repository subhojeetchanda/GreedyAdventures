# Greedy Adventures — AI Booking Assistant

AI chat assistant for **Greedy Adventures** built with Next.js (App Router), React, TypeScript, Vercel AI SDK, and Groq. Helps first-time skydivers compare packages, check policies, view media, and propose a booking with explicit user confirmation.

## How to run

```bash
npm i
cp .env.example .env.local
```

Add your keys to `.env.local`:

- `GROQ_API_KEY` *(required)* — free tier key from [console.groq.com](https://console.groq.com)
- `UPSTASH_REDIS_REST_URL` *(optional)* — Upstash Redis REST URL for durable booking storage
- `UPSTASH_REDIS_REST_TOKEN` *(optional)* — Upstash Redis REST token

Start the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and click **Ask us anything** (or `#chat`).

### Deploy on Vercel

1. Import this GitHub repository in Vercel.
2. Add `GROQ_API_KEY` (and `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` for persistent bookings) in Project Settings → Environment Variables.
3. Deploy.

## Architecture & grounding

- **Single source of truth (`lib/data.ts`):** All packages, destinations, media items, FAQs, and human handoff copy live in `lib/data.ts`.
- **Tool-grounded chat (`app/api/chat/route.ts`):** Uses `streamText` with `stepCountIs(5)` and five tools (`listPackages`, `showMedia`, `searchFaq`, `proposeBooking`, `handoffToHuman`). The system prompt restricts replies to facts returned by tools and triggers human handoff when unsure.
- **Custom chat UI (`components/Chat.tsx`):** Renders structured message text alongside interactive package cards (`Cards`), media (`Gallery`), human handoff cards, and the booking form (`Booking`).
- **Human-confirmed booking (`app/api/bookings/route.ts`, `lib/db.ts`):** `proposeBooking` only renders a confirmation card with a date picker, name field, and WhatsApp input. Nothing is saved until the user clicks **Confirm booking**, which sends a Zod-validated `POST /api/bookings` request.

## Choices

- **Chat SDK — Vercel AI SDK (`ai` + `@ai-sdk/react`, Apache-2.0, open source):** Chosen over opinionated drop-in widgets like assistant-ui, CopilotKit, or Chatscope because it handles streaming and typed multi-step tool calls cleanly while leaving UI rendering 100% custom to match the `greedyadventures.com` theme.
- **AI Model — `openai/gpt-oss-120b` via `@ai-sdk/groq` (Groq free tier):** Fast inference with reliable multi-step tool calling and strong adherence to strict grounding rules without inventing unreturned package details. *(Switched from `llama-3.3-70b-versatile`, which is no longer available on Groq.)*

## Data note

`lib/data.ts` was copied from the public homepage. Where homepage sections disagreed with each other (for example, Nepal destination card `"from US$400"` / `10,000 ft` vs. package card `"$750"` / `13,000 ft`, Mount Abu `₹29,999` vs. `₹35,400`, Dubai `AED 2,199` vs. `AED 2,749`), both values are flagged with `VERIFY` in `lib/data.ts`.

## Missing / next

- **Media assets (`public/photos/`, `public/videos/`):** Image and video paths are wired in `lib/data.ts` (and missing images hide gracefully in `Chat.tsx`), but the downloaded site photos/videos still need to be placed in `public/`.
- **Verified data & contact details:** Confirm the `VERIFY` price/altitude discrepancies and fill in `human.phone` / `human.email` (`TODO`) in `lib/data.ts`.
- **Durable database in production:** Configure `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`; without them `lib/db.ts` uses an in-memory fallback array (`mem`) that does not persist across restarts or serverless invocations.
- **Hardening & tests:** Add rate limiting on `/api/chat` and `/api/bookings`, an admin/view flow for saved bookings, and automated unit/integration tests.
- **Submission artifacts:** Complete `ai-log/prompts.md` (unedited prompt history) and `ai-log/NOTES.md`, then deploy to Vercel for the live link.
