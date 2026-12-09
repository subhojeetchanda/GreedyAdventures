import { streamText, tool, convertToModelMessages, stepCountIs, UIMessage } from "ai";
import { groq } from "@ai-sdk/groq";
import { z } from "zod";
import { packages, media, faq, human } from "@/lib/data";

const system = `You are the friendly booking assistant for Greedy Adventures (skydiving around the world). Many users are nervous first-timers: be warm and calm. Help first-time skydivers pick a package and book.
RULES: Only state facts returned by tools for that specific package or FAQ. Never invent prices, rules, dates, safety claims, training, gear, or photos/videos not present in the tool output.
If tools don't cover the question, say you're not sure and call handoffToHuman. Keep replies short and well-structured.
Use short paragraphs or plain "- " bullet lines with blank lines between sections. Do not use asterisks (* or **).
Use listPackages to show package cards (pass query when the user asks about a specific place/package), showMedia for photos/videos, searchFaq for policy questions. When a package card is shown, give a brief summary without repeating every field.
To book: confirm which package, then call proposeBooking. NEVER say a booking is made; the user confirms in the card. Dates are confirmed afterwards on WhatsApp. Prices are "from" prices: say so. Quote prices in their own currency; do not convert.`;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();
  const result = streamText({
    model: groq("openai/gpt-oss-120b"),
    system, stopWhen: stepCountIs(5),
    messages: convertToModelMessages(messages),
    tools: {
      listPackages: tool({
        description: "Show package cards. Filter by kind (tandem for first jumps, course for solo courses) and/or query (destination, city, country, or package name).",
        inputSchema: z.object({ kind: z.enum(["tandem","course"]).optional(), query: z.string().optional() }),
        execute: async ({ kind, query }) => {
          const q = query?.trim().toLowerCase();
          return packages.filter(p => (!kind || p.kind === kind) && (!q || `${p.id} ${p.name} ${p.location}`.toLowerCase().includes(q)));
        },
      }),
      showMedia: tool({ description: "Show photos/videos", inputSchema: z.object({}), execute: async () => media }),
      searchFaq: tool({ description: "Look up official answers", inputSchema: z.object({ query: z.string() }),
        execute: async ({ query }) => { const w = query.toLowerCase().split(/\W+/).filter(x => x.length > 2);
          const hits = faq.filter(f => w.some(t => (f.q + f.a).toLowerCase().includes(t))); return hits.length ? hits : { none: true }; } }),
      proposeBooking: tool({ description: "Show booking card (does NOT save)", inputSchema: z.object({ packageId: z.string() }),
        execute: async ({ packageId }) => packages.find(p => p.id === packageId) ?? { error: "unknown package" } }),
      handoffToHuman: tool({ description: "Offer a human", inputSchema: z.object({}), execute: async () => human }),
    },
  });
  return result.toUIMessageStreamResponse();
}
