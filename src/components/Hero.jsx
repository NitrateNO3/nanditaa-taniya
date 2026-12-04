import { credentials } from '../content/home.js'
import { Button, TextLink } from './ui.jsx'

// The cover. Type leads; the portrait sits as a framed plate with a caption,
// and the three things she is run along the foot like a masthead strip.
export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker">
            Motivational speaker for women <span aria-hidden="true">/</span> Author of <em>Silent Screams</em>
          </p>

          <h1 className="hero-title">
            <span className="line"><span>Life after</span></span>
            <span className="line"><span>a setback can</span></span>
            <span className="line"><span>still be <em>your own.</em></span></span>
          </h1>

          <div className="hero-foot">
            <p className="hero-sub">
              Honest keynotes that help women rebuild self-belief, independence and a life
              of their own — after life hasn&rsquo;t gone to plan.
            </p>
            <div className="hero-cta">
              <Button href="#invite">Invite her to speak</Button>
              <TextLink href="#story">Hear her story</TextLink>
            </div>
          </div>
        </div>

        <figure className="hero-plate">
          <div className="hero-frame">
            <img
              src="/img/nandita-portrait-1200.webp"
              srcSet="/img/nandita-portrait-720.webp 720w, /img/nandita-portrait-1200.webp 1200w"
              sizes="(max-width: 900px) 78vw, 36vw"
              width="1200"
              height="1500"
              alt="Portrait of Nandita Thakur"
              fetchpriority="high"
            />
          </div>
          <figcaption className="hero-caption">
            <span>Nandita Thakur</span>
            <span>Speaker &middot; Entrepreneur &middot; Author</span>
          </figcaption>
        </figure>
      </div>

      <div className="wrap">
        <dl className="masthead">
          {credentials.map((c) => (
            <div className="masthead-item" key={c.role}>
              <dt>{c.role}</dt>
              <dd>{c.fact}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
