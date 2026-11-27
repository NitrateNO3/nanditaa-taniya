import { topics } from '../content/home.js'
import { Arrow } from './icons.jsx'

export default function Bento() {
  return (
    <section className="section bento-sec" id="offer">
      <div className="wrap">
        <div className="bento-head reveal">
          <p className="eyebrow">What she brings into the room</p>
          <h2 className="section-title">An honest story &mdash; and something <em>real</em> to take away.</h2>
        </div>

        <div className="bento" data-stagger>
          <article className="bento-card b-wide b-copper reveal" data-cursor="Invite">
            <span className="bc-k">For women</span>
            <h3>Women&rsquo;s communities &amp; events</h3>
            <p>Honest keynotes for women&rsquo;s groups, associations and gatherings &mdash; built to leave the room with something to think about.</p>
            <a className="bc-link" href="#invite">Invite her <Arrow /></a>
          </article>

          <article className="bento-card b-tall reveal">
            <span className="bc-k">Five signature themes</span>
            <ul className="bc-themes">
              {topics.map((t, i) => (
                <li key={t.title}><span>{String(i + 1).padStart(2, '0')}</span>{t.title}</li>
              ))}
            </ul>
          </article>

          <article className="bento-card reveal">
            <span className="bc-k">For teams</span>
            <h3>Companies &amp; teams</h3>
            <p>Rebuilding self-belief, and keeping a life of your own outside of work.</p>
          </article>

          <article className="bento-card b-dark reveal" data-cursor="Read">
            <span className="bc-k">The book</span>
            <h3><em>Silent Screams</em></h3>
            <p>Her memoir &mdash; the words for everything that went unsaid.</p>
          </article>

          <article className="bento-card reveal">
            <span className="bc-k">Formats</span>
            <h3>In person &amp; online</h3>
            <p>Keynotes, talks and sessions, wherever your audience is.</p>
          </article>

          <article className="bento-card b-wide b-quote reveal">
            <span className="bc-flame" aria-hidden="true" />
            <p className="bc-big">&ldquo;Life after a setback can still be <em>your own.</em>&rdquo;</p>
          </article>
        </div>
      </div>
    </section>
  )
}
