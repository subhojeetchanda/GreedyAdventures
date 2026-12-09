import { saveBooking } from "@/lib/db";
import { packages } from "@/lib/data";
import { z } from "zod";
const S = z.object({ packageId: z.string(), date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), name: z.string().min(1), whatsapp: z.string().regex(/^\+?[0-9 ()-]{7,18}$/) });
export async function POST(req: Request) {
  const p = S.safeParse(await req.json());
  if (!p.success || !packages.some(x => x.id === p.data.packageId)) return Response.json({ error: "invalid" }, { status: 400 });
  const id = crypto.randomUUID();
  await saveBooking({ id, ...p.data, createdAt: new Date().toISOString() });
  return Response.json({ id }); // only reached after the user clicks Confirm
}
