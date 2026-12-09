"use client";
import { useChat } from "@ai-sdk/react";
import { useState, useEffect, useRef, Fragment } from "react";
import type { Pkg, Media } from "@/lib/data";

function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) return <code key={i}>{part.slice(1, -1)}</code>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

function parseList(lines: string[], start: number): [React.ReactNode, number] {
  const anyItem = /^(\s*)(?:[-*•]|(\d+)\.)\s+(.*)$/;
  const first = lines[start].match(anyItem)!;
  const baseIndent = first[1].length;
  const ordered = Boolean(first[2]);
  const items: { text: string; subs: React.ReactNode[] }[] = [];
  let i = start;
  while (i < lines.length) {
    if (!lines[i].trim()) {
      if (i + 1 < lines.length && anyItem.test(lines[i + 1])) { i++; continue; }
      break;
    }
    const m = lines[i].match(anyItem);
    if (!m) break;
    const indent = m[1].length;
    if (indent < baseIndent) break;
    if (indent > baseIndent && items.length > 0) {
      const [sub, nextI] = parseList(lines, i);
      items[items.length - 1].subs.push(sub);
      i = nextI;
      continue;
    }
    if (Boolean(m[2]) !== ordered && indent === baseIndent) break;
    items.push({ text: m[3].trim(), subs: [] });
    i++;
  }
  const Tag = ordered ? "ol" : "ul";
  return [<Tag key={start}>{items.map((it, j) => <li key={j}>{renderInline(it.text)}{it.subs}</li>)}</Tag>, i];
}

function MessageText({ text }: { text: string }) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) { i++; continue; }
    if (/^(?:[-*•]|\d+\.)\s+/.test(line)) {
      const [listNode, nextI] = parseList(lines, i);
      blocks.push(<Fragment key={blocks.length}>{listNode}</Fragment>);
      i = nextI;
      continue;
    }
    if (/^#{1,6}\s+/.test(line)) {
      blocks.push(<p key={blocks.length}><strong>{renderInline(line.replace(/^#{1,6}\s+/, ""))}</strong></p>);
      i++;
      continue;
    }
    const para: string[] = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (!cur || /^(?:[-*•]|\d+\.|#{1,6})\s+/.test(cur)) break;
      para.push(cur);
      i++;
    }
    blocks.push(<p key={blocks.length}>{para.map((p, j) => <Fragment key={j}>{j > 0 && <br />}{renderInline(p)}</Fragment>)}</p>);
  }
  return <>{blocks}</>;
}

function Cards({ items }: { items: Pkg[] }) {
  return <div className="stack">{items.map(p => (
    <div className="card" key={p.id}><img src={p.image} alt={p.name} onError={e => { e.currentTarget.style.display = "none"; }} />
      <h4>{p.name}</h4><small className="muted">{p.location} · {p.duration}</small><p><small>From</small> <b>{p.from}</b></p><ul>{p.includes.map(i => <li key={i}>{i}</li>)}</ul></div>))}</div>;
}
function Gallery({ items }: { items: Media[] }) {
  return <div className="stack">{items.map(m => <figure key={m.id}>
    {m.type === "video" ? <video src={m.src} poster={m.poster} controls playsInline preload="metadata" /> : <img src={m.src} alt={m.caption} onError={e => { e.currentTarget.style.display = "none"; }} />}
    <figcaption>{m.caption}</figcaption></figure>)}</div>;
}
function Booking({ pkg }: { pkg: Pkg }) {
  const [f, setF] = useState({ date: "", name: "", whatsapp: "" });
  const [state, setState] = useState<"idle" | "saving" | "done" | "err">("idle");
  const today = new Date().toISOString().slice(0, 10);
  async function confirm() {
    setState("saving");
    const r = await fetch("/api/bookings", { method: "POST", body: JSON.stringify({ packageId: pkg.id, ...f }) });
    setState(r.ok ? "done" : "err");
  }
  if (state === "done") return <div className="card"><b>Request received.</b> {pkg.name}, {f.date}. We’ll confirm your date on WhatsApp.</div>;
  return <div className="card"><h4>Confirm booking</h4><p>{pkg.name} · from {pkg.from}</p><small className="muted">Pick your preferred date. We confirm it on WhatsApp.</small>
    <input type="date" min={today} value={f.date} onChange={e => setF({ ...f, date: e.target.value })} />
    <input placeholder="Full name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
    <input placeholder="WhatsApp number (with country code)" inputMode="tel" value={f.whatsapp} onChange={e => setF({ ...f, whatsapp: e.target.value })} />
    <button disabled={!f.date || !f.name || !f.whatsapp || state === "saving"} onClick={confirm}>Confirm booking</button>
    {state === "err" && <small>Something went wrong. Please try again.</small>}</div>;
}

export default function Chat() {
  const { messages, sendMessage, status, error } = useChat();
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const msgsRef = useRef<HTMLDivElement>(null);
  useEffect(() => { const f = () => location.hash === "#chat" && setOpen(true); f(); addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, []);
  useEffect(() => { if (open && msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight; }, [open, messages, status]);
  return <>
    <button className="fab" onClick={() => setOpen(!open)}>
      {!open && <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>}
      {open ? "Close" : "Ask us anything"}
    </button>
    {open && <div className="panel">
      <div className="msgs" ref={msgsRef}>
        {messages.length === 0 && <p className="muted">Nervous? Good. Ask me anything about your first jump, or tell me where you’d like to go.</p>}
        {messages.map(m => <div key={m.id} className={"m " + m.role}>
          {m.parts.map((p, i) => {
            if (p.type === "text") return <MessageText key={i} text={p.text} />;
            if (p.type === "tool-listPackages" && p.state === "output-available") return <Cards key={i} items={p.output as Pkg[]} />;
            if (p.type === "tool-showMedia" && p.state === "output-available") return <Gallery key={i} items={p.output as Media[]} />;
            if (p.type === "tool-proposeBooking" && p.state === "output-available" && !("error" in (p.output as object))) return <Booking key={i} pkg={p.output as Pkg} />;
            if (p.type === "tool-handoffToHuman" && p.state === "output-available") { const h = p.output as any;
              return <div key={i} className="card">{h.message} {h.phone} {h.email}</div>; }
            return null; })}
        </div>)}
        {(status === "submitted" || status === "streaming") && <small className="muted">…</small>}
        {error && <small className="muted">Something went wrong. Please try again.</small>}
      </div>
      <div className="row"><input value={input} placeholder="Ask anything" onChange={e => setInput(e.target.value)}
        onKeyDown={e => { if (e.key === "Enter" && input.trim() && status !== "submitted" && status !== "streaming") { sendMessage({ text: input }); setInput(""); } }} /></div>
    </div>}
  </>;
}
