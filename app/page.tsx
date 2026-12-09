import Chat from "@/components/Chat";
import { packages, destinations, media, stories, type Pkg } from "@/lib/data";

const why = [
  { title: "Vetted dropzones", sub: "Licensed. Rated. Checked.", tone: "sky", icon: "M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3zm-1.2 10.6l4.4-4.4-1.2-1.2-3.2 3.2-1.4-1.4-1.2 1.2 2.6 2.6z" },
  { title: "Pick your date", sub: "Confirmed on WhatsApp", tone: "slate", icon: "M7 2v2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7zm12 8H5v8h14v-8z" },
  { title: "The price you see", sub: "No surprises at the desk", tone: "mint", icon: "M11.4 3H5a2 2 0 0 0-2 2v6.4a2 2 0 0 0 .6 1.4l7.6 7.6a2 2 0 0 0 2.8 0l6.4-6.4a2 2 0 0 0 0-2.8L12.8 3.6A2 2 0 0 0 11.4 3zM7.5 9A1.5 1.5 0 1 1 9 7.5 1.5 1.5 0 0 1 7.5 9z" },
  { title: "Free weather reschedule", sub: "Or your money back", tone: "cyan", icon: "M7 18h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7.1 8.6 3.5 3.5 0 0 0 7 15.5V18z" },
];

function PackageCard({ p }: { p: Pkg }) {
  return (
    <article className="pk">
      <div className="pk-media">
        <img src={p.image} alt={p.name} />
        <span className="pk-tag">{p.duration}</span>
      </div>
      <div className="pk-body">
        <h3>{p.name}</h3>
        <div className="pk-meta">
          <span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zm0-8.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" /></svg>
            {p.location}
          </span>
          {p.includes.map(item => (
            <span key={item}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" /></svg>
              {item}
            </span>
          ))}
        </div>
      </div>
      <div className="pk-foot">
        <div>
          <small>From</small>
          <b>{p.from}</b>
        </div>
        <span className="pk-loc">
          <img src={p.flag} alt="" className="flag" />
          {p.country}
        </span>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main>
      <header className="hero">
        <nav className="nav">
          <a href="#" className="logo">
            <b>GREEDY</b>
            <span>ADVENTURES</span>
          </a>
          <div className="nav-links">
            <a href="#destinations">Destinations</a>
            <a href="#learn">Learn</a>
            <a href="#blog">Blog</a>
          </div>
          <a className="btn sign" href="#chat">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z" /></svg>
            Sign in
          </a>
        </nav>

        <div className="hero-inner">
          <h1>Find your kind of adventure</h1>
          <p>Skydive around the world</p>
          <div className="hero-cta">
            <a className="btn" href="#destinations">Destinations</a>
            <a className="btn dark" href="#learn">Learn</a>
          </div>
        </div>

        <a className="hero-down" href="#destinations" aria-label="Scroll to destinations">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
        </a>
      </header>

      <section id="destinations" className="wrap sec">
        <h2>Where to next?</h2>
        <div className="grid-dest">
          {destinations.map(d => (
            <a href="#experiences" className="tile" key={d.name} style={{ backgroundImage: `url(${d.image})` }}>
              <div className="tile-foot">
                <img src={d.flag} alt="" className="tile-flag" />
                <b>{d.name.toUpperCase()}</b>
                {d.altitude && (
                  <dl className="tile-meta">
                    <div><dt>ALTITUDE</dt><dd>{d.altitude}</dd></div>
                    <div><dt>FROM</dt><dd>{d.from}</dd></div>
                  </dl>
                )}
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="wrap sec">
        <h2>Why Greedy Adventures</h2>
        <div className="grid-why">
          {why.map(w => (
            <div key={w.title} className="why-item">
              <span className={`why-ico ${w.tone}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={w.icon} /></svg>
              </span>
              <b>{w.title}</b>
              <span className="muted">{w.sub}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="experiences" className="wrap sec">
        <p className="eyebrow">Experiences</p>
        <h2>Pick your first jump</h2>
        <div className="grid-pk">
          {packages.filter(p => p.kind === "tandem").map(p => <PackageCard key={p.id} p={p} />)}
        </div>
      </section>

      <section id="learn" className="wrap sec">
        <p className="eyebrow">Learn</p>
        <h2>Ready to jump on your own?</h2>
        <div className="grid-pk">
          {packages.filter(p => p.kind === "course").map(p => <PackageCard key={p.id} p={p} />)}
        </div>
      </section>

      <section className="wrap sec">
        <p className="eyebrow">Memories</p>
        <h2>From the plane door</h2>
        <div className="grid-reel">
          {media.filter(m => m.type === "video").map(m => (
            <figure className="reel" key={m.id}>
              <div className="reel-media">
                {m.country && (
                  <span className="reel-loc">
                    {m.flag && <img src={m.flag} alt="" className="flag-round" />}
                    {m.country.toUpperCase()}
                  </span>
                )}
                <video src={m.src} poster={m.poster} controls playsInline preload="metadata" />
              </div>
              <figcaption>
                {m.title && <strong>{m.title}</strong>}
                <span>{m.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="blog" className="wrap sec">
        <p className="eyebrow">From the blog</p>
        <h2>Read before you jump</h2>
        <div className="grid-blog">
          {stories.map(s => (
            <article className="story" key={s.id}>
              <div className="story-img"><img src={s.image} alt={s.title} /></div>
              <h3>{s.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="ask">
        <div className="wrap ask-grid">
          <div className="ask-copy">
            <h2>Nervous?<br />Good.<br />Ask away.</h2>
            <p>The questions first-timers ask most. Anything else, leave your number and a real person calls you back.</p>
            <a className="btn dark" href="#chat">Ask us anything</a>
          </div>
          <div className="ask-photo">
            <img src="/photos/finale.jpg" alt="Tandem skydivers giving thumbs up in freefall" />
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap">
          <div className="ft-top">
            <div className="logo">
              <b>GREEDY</b>
              <span>ADVENTURES</span>
            </div>
            <div className="ft-cols">
              <div>
                <h4>Destinations</h4>
                {destinations.map(d => <a key={d.name} href="#destinations">{d.name}</a>)}
              </div>
              <div>
                <h4>Company</h4>
                <a href="#experiences">Memories</a>
                <a href="#chat">Contact us</a>
              </div>
              <div>
                <h4>Help</h4>
                <a href="#chat">Cancellations</a>
                <a href="#chat">My bookings</a>
                <a href="#chat">My account</a>
              </div>
            </div>
          </div>
          <div className="ft-bot">
            <span>© 2026 Greedy Adventures</span>
            <span className="ft-mid"><a href="#chat">Privacy</a><a href="#chat">Terms</a></span>
            <span>By Greedy Adventures</span>
          </div>
        </div>
      </footer>

      <Chat />
    </main>
  );
}
