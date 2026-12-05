import { singingNotes } from '../content/home.js'
import { Chapter, Split } from './ui.jsx'

// Four voice lines drifting across the section, like a held note.
const LINES = [
  { amp: 26, y: 70, period: 600 },
  { amp: 16, y: 96, period: 400 },
  { amp: 34, y: 120, period: 800 },
  { amp: 12, y: 146, period: 300 },
]
const wave = ({ amp, y, period }) => {
  let d = `M0 ${y}`
  for (let x = 0; x < 4800; x += period) {
    d += ` q${period / 4} ${-amp} ${period / 2} 0 t${period / 2} 0`
  }
  return d
}

export default function Singing() {
  return (
    <section className="section singing on-paper" id="singing" aria-label="I kept singing through chemotherapy">
      <div className="wrap">
        <div className="story-top" data-reveal>
          <Chapter n="04">Still singing</Chapter>
          <span className="story-rule" aria-hidden="true" />
          <span className="story-count" aria-hidden="true">Chapter four</span>
        </div>

        <div className="singing-grid">
          <div className="singing-main">
            <Split className="mega singing-title" text="I kept _singing_ through chemotherapy." />
            <figure className="singing-quote" data-reveal>
              <blockquote>
                <p>That is how I cope — when something goes wrong, I start doing what needs to be done.</p>
              </blockquote>
            </figure>
          </div>

          <div className="singing-note" data-reveal>
            <p className="label">The hardest year</p>
            <p>
              Living alone when I was diagnosed, I arranged my treatment before I even told
              my family — then carried on with my online music classes, right through
              chemotherapy.
            </p>
            <ul className="chips">
              {singingNotes.map((t) => <li key={t}><span aria-hidden="true">♪</span>{t}</li>)}
            </ul>
          </div>
        </div>
      </div>

      <div className="singing-voice" aria-hidden="true">
        <svg className="singing-waves" viewBox="0 0 2400 220" preserveAspectRatio="none">
          {LINES.map((l, i) => <path key={i} d={wave(l)} />)}
        </svg>
      </div>
    </section>
  )
}
