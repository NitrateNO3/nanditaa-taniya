import { EMAIL } from '../content/home.js'
import { asset } from '../lib/motion.js'
import { Arrow, Button, Split } from './ui.jsx'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-close">
          <div className="footer-close-head">
            <p className="label" data-reveal>Ready when you are</p>
            <Split className="mega footer-title" text="Begin the next _step._" />
          </div>
          <div className="footer-close-act" data-reveal>
            <p>Invite Nandita to speak at your event &mdash; or simply reach out and say hello.</p>
            <div className="footer-close-btns">
              <Button href="#invite">Invite her to speak</Button>
              <a className="ghostlink" href={`mailto:${EMAIL}`}>Email Nandita</a>
            </div>
          </div>
        </div>

        <div className="footer-cols">
          <div className="footer-brand">
            <img src={asset('img/logo-ivory.png')} alt="Nandita Speaks" width="1112" height="792" loading="lazy" />
            <p>
              Motivational speaker for women, entrepreneur and author of <i>Silent Screams</i>.
              Speaking about rebuilding self-belief after life&rsquo;s setbacks.
            </p>
          </div>
          <nav className="footer-col" aria-label="Explore">
            <h2 className="label">Explore</h2>
            <a href="#story">Her story</a>
            <a href="#themes">Speaking</a>
            <a href="#book">Silent Screams</a>
            <a href="#faq">Questions</a>
            <a href="#invite">Contact</a>
          </nav>
          <nav className="footer-col" aria-label="Invite">
            <h2 className="label">Invite</h2>
            <a href="#invite">Women&rsquo;s events</a>
            <a href="#invite">Companies &amp; teams</a>
            <a href={`mailto:${EMAIL}`}>Email enquiry</a>
          </nav>
          <div className="footer-col footer-write">
            <h2 className="label">Write</h2>
            <a className="footer-mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <span>nanditaspeaks.in</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {year} Nandita Thakur. All rights reserved.</span>
          <span className="footer-sign" aria-hidden="true">Nandita Thakur</span>
          <a className="footer-top" href="#top">Back to top <span aria-hidden="true"><Arrow /></span></a>
        </div>
      </div>
    </footer>
  )
}
