import { Arrow } from './icons.jsx'

function Words({ text, start = 0, accent = false }) {
  return text.split(' ').map((w, i) => (
    <span className={`w${accent ? ' accent' : ''}`} style={{ '--wi': start + i }} key={i}>
      <span>{w}</span>
    </span>
  ))
}

export default function Hero() {
  return (
    <section className="hero2" id="top">
      <div className="hero2-media" aria-hidden="true">
        <img src="/img/nandita-hero.jpg" alt="" />
      </div>
      <span className="hero2-scrim" aria-hidden="true" />
      <span className="hero2-aura" aria-hidden="true" />

      <div className="hero2-inner">
        <p className="hero2-eyebrow reveal">
          <span className="he-rule" aria-hidden="true" />
          Motivational speaker for women &nbsp;·&nbsp; Author of <em>Silent Screams</em>
        </p>

        <h1 className="hero2-title words">
          <Words text="Life after a setback" />
          <br />
          <Words text="can still be" start={4} />
          <Words text="your own." start={7} accent />
        </h1>

        <p className="hero2-sub reveal d2">
          Honest keynotes that help women rebuild self-belief, independence and a life
          of their own — after life hasn&rsquo;t gone to plan.
        </p>

        <div className="hero2-cta reveal d3">
          <a className="hero2-btn" href="#invite" data-cursor="Invite">Invite her to speak <Arrow /></a>
          <a className="hero2-ghost" href="#story" data-cursor="Story">Hear her story</a>
        </div>

        <div className="hero2-explore reveal d3">
          <span className="he-label">Explore</span>
          <a href="#story">Her story</a>
          <a href="#themes">What she speaks about</a>
          <a href="#book"><em>Silent Screams</em></a>
        </div>
      </div>

      <a className="hero2-scroll" href="#offer" aria-label="Scroll to explore">
        <span>Scroll</span>
        <span className="hero2-scroll-line" aria-hidden="true" />
      </a>
    </section>
  )
}
