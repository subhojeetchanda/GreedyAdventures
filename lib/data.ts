// SINGLE SOURCE OF TRUTH (copied from the homepage screenshot, 2026-12-07).
// The assistant may only state facts that exist in this file. "VERIFY" = confirm on the live site.
export type Pkg = { id: string; kind: "tandem" | "course"; name: string; location: string; from: string; image: string; duration: string; includes: string[] };
export type Media = { id: string; type: "image" | "video"; src: string; poster?: string; caption: string };

export const packages: Pkg[] = [
  { id: "dubai-palm", kind: "tandem", name: "Palm Tandem Skydive", location: "Palm Dropzone, Dubai", from: "AED 2,749",
    image: "/photos/dubai-palm.jpg", duration: "4 hours", includes: ["Photos and edited video"] /* VERIFY: card text was cut off; altitude 13,000 ft per destination card */ },
  { id: "pattaya-sea-view", kind: "tandem", name: "Sea View Tandem Skydive – Pattaya", location: "Pattaya, Thailand", from: "฿9,500",
    image: "/photos/pattaya.webp", duration: "4–5 hours", includes: ["13,000 ft jump", "60s freefall"] },
  { id: "mount-abu", kind: "tandem", name: "Tandem Skydive — Mount Abu, Rajasthan", location: "Mount Abu / Abu Road, India", from: "₹35,400",
    image: "/photos/mount-abu.jpg", duration: "3–4 hours", includes: ["About 10,000 ft jump"] /* VERIFY: homepage destination card says from ₹29,999 */ },
  { id: "pokhara", kind: "tandem", name: "Tandem Skydive — Pokhara, Nepal", location: "Pokhara, Nepal (Annapurna and Phewa views)", from: "$750",
    image: "/photos/pokhara.jpg", duration: "3 hours", includes: ["13,000 ft, as advertised"] /* VERIFY: destination card says from US$400, 10,000 ft */ },
  { id: "a-license", kind: "course", name: "A License Course", location: "Pattaya, Thailand", from: "฿155,800",
    image: "/photos/a-license.jpg", duration: "16 days", includes: ["25 jumps", "USPA A License"] },
  { id: "aff", kind: "course", name: "AFF Course", location: "Pattaya, Thailand", from: "฿85,800",
    image: "/photos/aff.jpg", duration: "8 days", includes: ["7 jumps", "Equipment included"] },
];
export const destinations = [
  { name: "Pattaya", altitude: "13,000 ft", from: "฿9,500", image: "/photos/dest-pattaya.jpg" },
  { name: "Nepal", altitude: "10,000 ft", from: "US$400", image: "/photos/dest-nepal.jpg" },
  { name: "Mount Abu", altitude: "10,000 ft", from: "₹29,999", image: "/photos/dest-mount-abu.jpg" },
  { name: "Dubai", altitude: "13,000 ft", from: "AED 2,199", image: "/photos/dest-dubai.jpg" },
  { name: "Indonesia", altitude: "", from: "", image: "/photos/dest-indonesia.jpg" },
  { name: "Russia", altitude: "", from: "", image: "/photos/dest-russia.jpg" },
];
export const media: Media[] = [
  { id: "m1", type: "video", src: "/videos/pattaya-tandem.mp4", poster: "/videos/pattaya-tandem.jpg", caption: "Tandem jump, Thailand: out the door at 13,000 ft" },
  { id: "m2", type: "video", src: "/videos/india-tandem.mp4", poster: "/videos/india-tandem.jpg", caption: "Tandem jump, India: nervous on the ground, high-fives after" },
  { id: "m3", type: "image", src: "/photos/hero.jpg", caption: "Greedy Adventures tandem jump" },
];
export const faq: { q: string; a: string }[] = [
  { q: "Why Greedy Adventures? dropzones safety licensed", a: "Dropzones are vetted: licensed, rated and checked." },
  { q: "How do I pick a date? booking confirmation WhatsApp", a: "You pick your date, and it is confirmed on WhatsApp." },
  { q: "Price hidden fees surprises", a: "The price you see is the price: no surprises at the desk." },
  { q: "Weather reschedule refund bad weather", a: "Weather reschedules are free, or you get your money back." },
  { q: "Nervous questions callback human", a: "Leave your number and a real person calls you back." },
  { q: "Destinations where countries", a: "Pattaya (Thailand), Nepal, Mount Abu (India), Dubai, Indonesia and Russia." },
];
// TODO: no phone/email visible on the page. Use what the Contact page says.
export const human = { message: "Leave your number and a real person will call you back.", phone: "", email: "" };
