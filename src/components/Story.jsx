import { earlyLife } from '../content/home.js'
import { Chapter, Split } from './ui.jsx'

// Chapter 01, on paper. A framed opening statement (the "edges"), her own
// words beside it, the four facts of her early life as a row of plates, and
// the line that turns the page.
export default function Story() {
  return (
    <section className="section story on-paper" id="story">
      <div className="wrap">
        <div className="story-top" data-reveal>
          <Chapter n="01">Where it begins</Chapter>
          <span className="story-rule" aria-hidden="true" />
          <span className="story-count" aria-hidden="true">Chapter one</span>
        </div>

        <div className="story-frame">
          <Split className="mega story-title" text="For years, my world had _edges._" />
          <div className="story-copy" data-reveal>
            <p className="story-lead">
              I married young, became a mother early, and never finished college.
            </p>
            <p>
              For years, my whole world was my family and my home — a handful of roles
              that held my days.
            </p>
          </div>
        </div>

        <ul className="edges" aria-label="Her early life">
          {earlyLife.map((e, i) => (
            <li key={e} data-reveal>
              <span className="edge-n" aria-hidden="true">0{i + 1}</span>
              <span className="edge-t">{e}</span>
            </li>
          ))}
        </ul>

        <p className="story-turn" data-reveal>
          Until, quietly, something in me began to ask &mdash;
          <span className="story-drop" aria-hidden="true" />
        </p>
      </div>
    </section>
  )
}
