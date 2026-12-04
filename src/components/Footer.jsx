import { EMAIL } from '../content/home.js'
import { TextLink } from './ui.jsx'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer on-ink">
      <div className="wrap">
        <div className="footer-sign">
          <div className="footer-sign-head">
            <p className="label">Ready when you are</p>
            <p className="footer-big">Begin the <em>next step.</em></p>
          </div>
          <div className="footer-sign-body">
            <p className="footer-sub">
              Invite Nandita to speak at your event &mdash; or simply reach out and say hello.
            </p>
            <div className="footer-actions">
              <TextLink href="#invite">Invite her to speak</TextLink>
              <TextLink href={`mailto:${EMAIL}`}>Email Nandita</TextLink>
            </div>
          </div>
        </div>

        <div className="footer-cols">
          <div className="footer-brand">
            <img src="/img/logo-ivory.png" alt="Nandita Speaks" width="1112" height="792" loading="lazy" />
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
        </div>

        <div className="footer-bottom">
          <span>&copy; {year} Nandita Thakur. All rights reserved.</span>
          <a href="#top">Back to top</a>
          <span>nanditaspeaks.in</span>
        </div>
      </div>
    </footer>
  )
}
