import Chat from "@/components/Chat";
import { packages, destinations, media } from "@/lib/data";
const why = [["Vetted dropzones","Licensed. Rated. Checked."],["Pick your date","Confirmed on WhatsApp"],["The price you see","No surprises at the desk"],["Free weather reschedule","Or your money back"]];
export default function Home() {
  return <main>
    <header className="hero"><nav className="nav"><span className="logo">GREEDY</span><span>Destinations &nbsp; Learn &nbsp; Blog</span><a className="btn" style={{padding:"6px 14px"}} href="#">Sign in</a></nav>
      <div><h1>Find your kind of adventure</h1><p>Skydive around the world</p><a className="btn" href="#">Destinations</a><a className="btn dark" href="#">Learn</a></div></header>
    <section className="wrap sec"><h2>Where to next?</h2><div className="row4" style={{marginTop:16}}>
      {destinations.map(d => <div className="tile" key={d.name} style={{backgroundImage:`url(${d.image})`}}><b>{d.name.toUpperCase()}</b>{d.altitude && <span>{d.altitude} · from {d.from}</span>}</div>)}</div></section>
    <section className="wrap sec"><h2>Why Greedy Adventures</h2><div className="row4" style={{marginTop:16}}>
      {why.map(([t, s]) => <div key={t} style={{flex:"1 0 150px"}}><b>{t}</b><br /><span className="muted">{s}</span></div>)}</div></section>
    <section className="wrap sec"><p className="eyebrow">Experiences</p><h2>Pick your first jump</h2><div className="row4" style={{marginTop:16}}>
      {packages.filter(p => p.kind === "tandem").map(p => <div className="pk" key={p.id}><img src={p.image} alt={p.name} /><div><b>{p.name}</b><p className="muted">{p.location}</p>From <b>{p.from}</b></div></div>)}</div></section>
    <section className="wrap sec"><p className="eyebrow">Real jumps</p><h2>From the plane door</h2><div className="row4" style={{marginTop:16}}>
      {media.filter(m => m.type === "video").map(m => <figure className="reel" key={m.id}><video src={m.src} poster={m.poster} controls playsInline preload="metadata" /><figcaption>{m.caption}</figcaption></figure>)}</div></section>
    <section className="ask"><div className="wrap"><h2>Nervous?<br />Good.<br />Ask away.</h2><p>The questions first-timers ask most. Anything else, leave your number and a real person calls you back.</p><a className="btn dark" href="#chat">Ask us anything</a></div></section>
    <footer><div className="wrap">© 2026 Greedy Adventures</div></footer>
    <Chat />
  </main>;
}
