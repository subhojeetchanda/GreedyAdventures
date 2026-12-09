type Booking = { id: string; packageId: string; date: string; name: string; whatsapp: string; createdAt: string };
const mem: Booking[] = [];
export async function saveBooking(b: Booking) {
  const url = process.env.UPSTASH_REDIS_REST_URL, tok = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !tok) { mem.push(b); return; } // dev fallback, not durable
  await fetch(`${url}/lpush/bookings`, { method: "POST", headers: { Authorization: `Bearer ${tok}` }, body: JSON.stringify(b) });
}
