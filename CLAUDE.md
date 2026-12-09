# Greedy Adventures assistant: rules for Claude Code
- Stack: Next.js (app router), Vercel AI SDK v5, Groq. Keep it small.
- Facts live ONLY in lib/data.ts. Never hardcode prices/policies elsewhere.
- The model must never write to the DB. Booking saves only via POST /api/bookings after a UI click.
- Design: match greedyadventures.com exactly. Forbidden: orange, violet, gradients, sparkle icons, default chat template.
- Plan first, then small commits with clear messages. Log every prompt to ai-log/prompts.md, unedited.
