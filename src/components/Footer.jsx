import { Arrow } from './icons.jsx'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-cta reveal">
          <span className="footer-cta-mark" aria-hidden="true" />
          <p className="eyebrow footer-cta-k">Ready when you are</p>
          <h2 className="footer-cta-big">Begin the<br /><em>next step.</em></h2>
          <p className="footer-cta-sub">
            Invite Nandita to speak at your event &mdash; or simply reach out and say hello.
          </p>
          <div className="footer-cta-actions">
            <a className="btn btn-swipe" href="#invite">
              <span className="btn-roll"><span>Invite her to speak</span><span aria-hidden="true">Invite her to speak</span></span>
              <Arrow />
            </a>
            <a className="btn btn-ghost btn-swipe" href="mailto:hello@nanditaspeaks.in">
              <span className="btn-roll"><span>Email Nandita</span><span aria-hidden="true">Email Nandita</span></span>
            </a>
          </div>
        </div>

        <div className="footer-top">
          <div className="footer-brand">
            <img className="fb-logo" src="/img/logo-ivory.png" alt="Nandita Speaks" width="196" height="140" />
            <p>
              Motivational speaker for women, entrepreneur and author of
              {' '}<span className="serif" style={{ fontStyle: 'italic' }}>Silent Screams</span>.
              Speaking about rebuilding self-belief after life&rsquo;s setbacks.
            </p>
          </div>
          <div className="footer-col">
            <h4>Explore</h4>
            <a href="#story">Her story</a>
            <a href="#themes">Speaking</a>
            <a href="#book">Silent Screams</a>
            <a href="#invite">Contact</a>
          </div>
          <div className="footer-col">
            <h4>Invite</h4>
            <a href="#invite">Women&rsquo;s events</a>
            <a href="#invite">Companies &amp; teams</a>
            <a href="mailto:hello@nanditaspeaks.in">Email enquiry</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {year} Nandita Thakur. All rights reserved.</span>
          <span>nanditaspeaks.in</span>
        </div>
      </div>
    </footer>
  )
}
