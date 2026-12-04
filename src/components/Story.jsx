import { earlyLife } from '../content/home.js'
import { Chapter } from './ui.jsx'

export default function Story() {
  return (
    <section className="section story" id="story">
      <div className="wrap story-grid">
        <Chapter n="01" className="story-chapter reveal">Where it begins</Chapter>

        <h2 className="display story-title reveal">
          For years, my world had <em>edges.</em>
        </h2>

        <div className="story-body reveal">
          <p className="dropcap">
            I married young, became a mother early, and never finished college. For years,
            my whole world was my family and my home — a handful of roles that held my days.
          </p>
        </div>

        <aside className="story-margin reveal" aria-label="Her early life, in brief">
          <p className="label">The edges</p>
          <ul>
            {earlyLife.map((e) => <li key={e}>{e}</li>)}
          </ul>
        </aside>

        <p className="story-turn reveal">
          Until, quietly, something in me began to ask &mdash;
        </p>
      </div>
    </section>
  )
}
