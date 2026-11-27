import { Arrow } from './icons.jsx'

export default function WhoFor() {
  return (
    <section className="section wrap" id="whofor">
      <div className="reveal">
        <p className="eyebrow">Who invites me</p>
        <h2 className="section-title" style={{ marginTop: '1rem', maxWidth: '18ch' }}>
          Rooms where an honest story <em>helps.</em>
        </h2>
      </div>
      <div className="whofor-grid" data-stagger>
        <article className="aud-card reveal">
          <div className="aud-top">
            <span className="aud-num">01</span>
            <span className="aud-tag">For women</span>
          </div>
          <h3>Women&rsquo;s communities &amp; events</h3>
          <p>
            Talks for women&rsquo;s groups, associations and gatherings — for audiences
            who want an honest story and something real to take away.
          </p>
          <ul className="aud-chips">
            <li>Women&rsquo;s groups</li>
            <li>Associations</li>
            <li>Community events</li>
          </ul>
          <a className="aud-link textlink" href="#invite">Talks for women&rsquo;s events <Arrow /></a>
        </article>

        <article className="aud-card reveal">
          <div className="aud-top">
            <span className="aud-num">02</span>
            <span className="aud-tag">For teams</span>
          </div>
          <h3>Companies &amp; teams</h3>
          <p>
            Sessions for teams and middle managers on rebuilding self-belief and
            keeping a life of your own outside of work.
          </p>
          <ul className="aud-chips">
            <li>Teams</li>
            <li>Middle managers</li>
            <li>Company sessions</li>
          </ul>
          <a className="aud-link textlink" href="#invite">Sessions for teams <Arrow /></a>
        </article>
      </div>
    </section>
  )
}
