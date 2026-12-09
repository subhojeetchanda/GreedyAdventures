import "./globals.css";
import { Inter, Bebas_Neue } from "next/font/google";
const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const head = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--font-head" }); // VERIFY vs site heading font in DevTools
export const metadata = { title: "Greedy Adventures: Skydive around the world" };
export default function L({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${inter.variable} ${head.variable}`} suppressHydrationWarning><body suppressHydrationWarning>{children}</body></html>;
}
