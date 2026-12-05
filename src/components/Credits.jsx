import { credentials, topics } from '../content/home.js'

// At a glance: one ivory card that sits across the join between the hero and
// the story — who she is in three columns, and what she speaks on beneath.
export default function Credits() {
  return (
    <section className="glance" aria-label="At a glance">
      <div className="wrap">
        <div className="glance-card on-paper" data-reveal>
          <dl className="glance-cols">
            {credentials.map((c, i) => (
              <div className="glance-col" key={c.role}>
                <span className="glance-n" aria-hidden="true">0{i + 1}</span>
                <dt>{c.role}</dt>
                <dd>{c.fact}</dd>
              </div>
            ))}
          </dl>
          <div className="glance-topics">
            <p className="label">Speaks on</p>
            <ul>
              {topics.map((t) => <li key={t.title}>{t.title}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
