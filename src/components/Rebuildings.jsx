import { rebuilds } from '../content/home.js'
import { Chapter } from './ui.jsx'

export default function Rebuildings() {
  return (
    <section className="section rebuild" id="rebuild" aria-label="I have rebuilt more than once">
      <div className="wrap">
        <div className="sec-head">
          <Chapter n="03" className="reveal">Rebuilt more than once</Chapter>
          <h2 className="display reveal">Life didn&rsquo;t fall apart <em>once.</em></h2>
        </div>

        <ol className="steps">
          {rebuilds.map((r) => (
            <li className="step reveal" key={r.n}>
              <span className="step-n" aria-hidden="true">{r.n}</span>
              <h3 className="step-label">{r.label}</h3>
              <p className="step-line">{r.line}</p>
            </li>
          ))}
        </ol>

        <p className="rebuild-payoff reveal">
          And each time, it kept asking me to <em>begin again.</em>
        </p>
      </div>
    </section>
  )
}
