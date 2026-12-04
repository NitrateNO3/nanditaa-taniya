import { topics, takeaways } from '../content/home.js'
import { Chapter, TextLink } from './ui.jsx'

const pad = (n) => String(n).padStart(2, '0')

// Chapter 05: the five themes as an index (all readable at once — no tabs),
// followed by what an audience leaves with.
export default function Themes() {
  return (
    <section className="section themes" id="themes">
      <div className="wrap">
        <div className="sec-head sec-head-split">
          <div>
            <Chapter n="05" className="reveal">What I carry into the room</Chapter>
            <h2 className="display reveal">Five things I speak <em>about.</em></h2>
          </div>
          <TextLink href="#invite" className="reveal">Invite her to speak</TextLink>
        </div>

        <ol className="index">
          {topics.map((t, i) => (
            <li className="index-row reveal" key={t.title}>
              <span className="index-n" aria-hidden="true">{pad(i + 1)}</span>
              <h3 className="index-title">{t.title}</h3>
              <p className="index-body">{t.body}</p>
            </li>
          ))}
        </ol>

        <div className="takeaways" id="takeaways">
          <div className="takeaways-head reveal">
            <p className="label">What the audience leaves with</p>
            <h3 className="title-2">An honest story — and something <em>real</em> to take away.</h3>
          </div>
          <div className="takeaways-grid">
            {takeaways.map((it) => (
              <article className="takeaway reveal" key={it.k}>
                <span className="takeaway-n" aria-hidden="true">{it.k}</span>
                <h4>{it.t}</h4>
                <p>{it.b}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
