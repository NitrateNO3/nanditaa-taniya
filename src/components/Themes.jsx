import { useState } from 'react'
import { topics } from '../content/home.js'
import { Arrow } from './icons.jsx'

const pad = (n) => String(n).padStart(2, '0')

export default function Themes() {
  const [active, setActive] = useState(0)
  const t = topics[active]

  return (
    <section className="section tone-stone" id="themes">
      <div className="wrap">
        <div className="th-head reveal">
          <div>
            <p className="eyebrow">Chapter 05 &mdash; What I carry into the room</p>
            <h2 className="section-title th-title">Five things I speak <em>about.</em></h2>
          </div>
          <a className="textlink th-link" href="#invite" data-cursor="Invite">Invite her to speak <Arrow /></a>
        </div>

        <div className="th-explorer reveal">
          <ul className="th-nav" role="tablist" aria-label="Speaking themes">
            {topics.map((tp, i) => (
              <li key={tp.title} role="presentation">
                <button
                  className={`th-opt ${i === active ? 'is-active' : ''}`}
                  role="tab"
                  aria-selected={i === active}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                >
                  <span className="th-opt-n">{pad(i + 1)}</span>
                  <span className="th-opt-t">{tp.title}</span>
                  <span className="th-opt-ar" aria-hidden="true"><Arrow /></span>
                </button>
              </li>
            ))}
          </ul>

          <div className="th-stage" role="tabpanel" aria-live="polite">
            <span className="th-flame" aria-hidden="true" />
            <span className="th-stage-glow" aria-hidden="true" />
            <span className="th-wm" aria-hidden="true">{pad(active + 1)}</span>
            <div className="th-stage-in" key={active}>
              <p className="th-stage-k">Theme {pad(active + 1)} / {pad(topics.length)}</p>
              <h3 className="th-stage-t">{t.title}</h3>
              <p className="th-stage-b">{t.body}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
