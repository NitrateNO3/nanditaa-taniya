import { singingNotes } from '../content/home.js'
import { Chapter } from './ui.jsx'

export default function Singing() {
  return (
    <section className="section singing tone-bone" id="singing" aria-label="I kept singing through chemotherapy">
      <div className="wrap singing-grid">
        <Chapter n="04" className="singing-chapter reveal">Still singing</Chapter>

        <h2 className="display singing-title reveal">
          I kept <em>singing</em> through chemotherapy.
        </h2>

        <figure className="pullquote reveal">
          {/* five ruled lines: a music staff, the one illustrative motif on the page */}
          <span className="staff" aria-hidden="true"><i /><i /><i /><i /><i /></span>
          <blockquote>
            <p>
              That is how I cope — when something goes wrong, I start doing what
              needs to be done.
            </p>
          </blockquote>
        </figure>

        <div className="singing-note reveal">
          <p className="label">The hardest year</p>
          <p>
            Living alone when I was diagnosed, I arranged my treatment before I even told
            my family — then carried on with my online music classes, right through
            chemotherapy.
          </p>
          <ul className="plainlist">
            {singingNotes.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
