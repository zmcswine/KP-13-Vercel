const bioParagraphs = ["Hailing from the Westside of Atlanta, Georgia, KP is a rising hip-hop force blending melodic finesse with hard-hitting, heart-pounding energy. Her sound lives at the intersection of raw street truth and feminine power, delivering records that are as emotionally charged as they are unapologetically bold.", "KP’s music is driven by smooth melodies, confident cadence, and bass-heavy beats, creating a vibe that moves both the mind and the body. She effortlessly balances vulnerability and strength, bringing a fresh, elevated voice to Atlanta’s legacy of hip-hop while carving a lane uniquely her own.", "With every track, KP commands attention—her presence is magnetic, her delivery fearless, and her energy undeniable. Whether she’s floating over melodic hooks or snapping with precision bars, KP represents the new era of Southern rap: confident, stylish, emotionally real, and built to last.", "Rooted in her Westside upbringing and fueled by ambition, KP isn’t just making music; she’s building a movement that celebrates power, passion, and presence."];

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container heroGrid">
          <div className="card">
            <h1 className="h1">KP</h1>
            <p className="sub">
              Westside Atlanta hip-hop artist with a melodic edge and heart-pounding feminine energy.
            </p>
            <div className="ctas">
              <a className="btn btnPrimary" href="#contact">Book KP</a>
              <a className="btn" href="#photos">View Photos</a>
            </div>
            <p className="small" style={{ marginTop: 14 }}>
              Instagram: <strong>@7Ment</strong> • Email: <strong>7mdoran7m@gmail.com</strong>
            </p>
          </div>

          <div className="card">
            <div className="kicker">FEATURED</div>
            <h2 className="h2">Latest Single</h2>
            <p className="p">Add Spotify/Apple links later — this template deploys clean first.</p>
          </div>
        </div>
      </section>

      <section id="photos" className="section">
        <div className="container">
          <div className="kicker">PHOTO GALLERY</div>
          <h2 className="h2">Swipe Carousel</h2>
          <p className="p">Replace placeholders by adding images to <code>/public/images</code>.</p>

          <div className="carousel" aria-label="Photo carousel">
            {["Press Photo 1", "Press Photo 2", "Press Photo 3"].map((label) => (
              <div className="slide" key={label}>
                <div className="placeholder">KP</div>
                <div className="slideInner">
                  <p style={{ margin: 0, fontWeight: 800 }}>{label}</p>
                  <p className="p" style={{ marginTop: 6 }}>Swap in a real image later.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="bio" className="section">
        <div className="container">
          <div className="kicker">ARTIST BIO</div>
          <h2 className="h2">About KP</h2>
          <div className="card" style={{ marginTop: 14 }}>
            {bioParagraphs.map((para, idx) => (
              <p key={idx} className="p" style={{ marginTop: idx === 0 ? 0 : 14 }}>
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container">
          <div className="kicker">BOOKING</div>
          <h2 className="h2">Contact</h2>
          <p className="p">For booking, features, and press inquiries:</p>

          <div className="grid3" style={{ marginTop: 14 }}>
            <div className="card">
              <div className="kicker">EMAIL</div>
              <p className="p"><strong>7mdoran7m@gmail.com</strong></p>
            </div>
            <div className="card">
              <div className="kicker">PHONE</div>
              <p className="p"><strong>+1 (404) 287-5969</strong></p>
            </div>
            <div className="card">
              <div className="kicker">INSTAGRAM</div>
              <p className="p"><strong>@7Ment</strong></p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
