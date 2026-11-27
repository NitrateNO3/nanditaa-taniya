import { useState } from 'react'
import { Arrow } from './icons.jsx'

export default function Invite() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const f = e.target
    const body = [
      `Name: ${f.name.value}`,
      `Email: ${f.email.value}`,
      `Organisation: ${f.org.value}`,
      `Event date / timing: ${f.date.value}`,
      `Audience & size: ${f.audience.value}`,
      `Format: ${f.format.value}`,
      '',
      f.message.value,
    ].join('\n')
    window.location.href =
      `mailto:hello@nanditaspeaks.in?subject=${encodeURIComponent('Speaking enquiry')}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section className="section iv-sec" id="invite">
      <div className="wrap">
        <div className="iv-panel reveal">
          <span className="iv-aurora" aria-hidden="true"><span className="iv-blob b1" /><span className="iv-blob b2" /></span>

          <div className="iv-intro">
            <span className="iv-badge"><span className="dot" /> Let&rsquo;s talk</span>
            <h2 className="iv-head">Invite Nandita to <em>speak.</em></h2>
            <p className="iv-lede">
              Planning an event for women, or a session for your team? Tell me the date,
              the audience, and what you have in mind. You don&rsquo;t need to book a call first.
            </p>
            <div className="iv-contacts">
              <a href="mailto:hello@nanditaspeaks.in" data-cursor="Email">hello@nanditaspeaks.in</a>
            </div>
            <p className="iv-where">
              I have spoken at sessions for cancer patients — and I&rsquo;d love to speak at yours.
            </p>
            <p className="iv-sign">Nandita</p>
          </div>

          <div className="iv-formcard">
            {sent ? (
              <div className="form-success">
                <div className="check" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5 11-11" /></svg>
                </div>
                <h3>Thank you</h3>
                <p>Your enquiry is on its way. Nandita will get back to you soon.</p>
              </div>
            ) : (
              <form className="enquiry-form" onSubmit={handleSubmit}>
                <div className="form-head">
                  <span className="fh-ic" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
                  </span>
                  <div>
                    <h3>Send an enquiry</h3>
                    <p>No need to book a call first.</p>
                  </div>
                </div>
                <div className="fr fr-2">
                  <div><label htmlFor="name">Your name</label><input id="name" name="name" type="text" required autoComplete="name" /></div>
                  <div><label htmlFor="email">Email</label><input id="email" name="email" type="email" required autoComplete="email" /></div>
                </div>
                <div className="fr fr-2">
                  <div><label htmlFor="org">Organisation / event</label><input id="org" name="org" type="text" /></div>
                  <div><label htmlFor="date">Date or timing</label><input id="date" name="date" type="text" placeholder="e.g. March 2026" /></div>
                </div>
                <div className="fr fr-2">
                  <div><label htmlFor="audience">Audience &amp; size</label><input id="audience" name="audience" type="text" placeholder="e.g. 80 women" /></div>
                  <div>
                    <label htmlFor="format">Format</label>
                    <select id="format" name="format" defaultValue="In person">
                      <option>In person</option><option>Online</option><option>Either / not sure yet</option>
                    </select>
                  </div>
                </div>
                <div className="fr"><label htmlFor="message">What do you have in mind?</label><textarea id="message" name="message" rows="2" /></div>
                <button className="btn-primary iv-submit" type="submit">Send enquiry <Arrow /></button>
                <p className="enquiry-note">I usually reply within a few days.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
