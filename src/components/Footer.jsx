import { EMAIL } from '../content/home.js'
import { asset } from '../lib/motion.js'
import { Marquee } from './ui.jsx'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <a className="footer-cta" href="#invite" aria-label="Begin the next step — invite Nandita to speak">
        <Marquee items={['Begin the next step', 'Ready when you are']} />
      </a>

      <div className="wrap">
        <div className="footer-cols">
          <div className="footer-brand">
            <img src={asset('img/logo-ivory.png')} alt="Nandita Speaks" width="1112" height="792" loading="lazy" />
            <p>
              Motivational speaker for women, entrepreneur and author of <i>Silent Screams</i>.
              Speaking about rebuilding self-belief after life&rsquo;s setbacks.
            </p>
          </div>
          <div className="footer-say">
            <p className="label">Ready when you are</p>
            <p>Invite Nandita to speak at your event &mdash; or simply reach out and say hello.</p>
            <a className="ghostlink" href={`mailto:${EMAIL}`}>Email Nandita</a>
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
        </div>
      </div>

      <p className="footer-name" aria-hidden="true">Nandita Thakur</p>

      <div className="wrap footer-bottom">
        <span>&copy; {year} Nandita Thakur. All rights reserved.</span>
        <a href="#top">Back to top ↑</a>
        <span>nanditaspeaks.in</span>
      </div>
    </footer>
  )
}
