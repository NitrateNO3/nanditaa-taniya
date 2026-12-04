import { credentials } from '../content/home.js'

// Who she is, in three lines — a quiet band between the hero and the story.
export default function Credits() {
  return (
    <section className="credits-band" aria-label="At a glance">
      <dl className="wrap credits">
        {credentials.map((c) => (
          <div className="credit" key={c.role} data-reveal>
            <dt>{c.role}</dt>
            <dd>{c.fact}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
