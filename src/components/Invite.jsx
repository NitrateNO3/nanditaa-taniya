import { useState } from 'react'
import { EMAIL } from '../content/home.js'
import { Button, Split } from './ui.jsx'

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
      `mailto:${EMAIL}?subject=${encodeURIComponent('Speaking enquiry')}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section className="section invite" id="invite">
      <span className="invite-glow" aria-hidden="true" />
      <div className="wrap">
        <div className="story-top" data-reveal>
          <p className="label"><span className="dot" aria-hidden="true" /> Let&rsquo;s talk</p>
          <span className="story-rule" aria-hidden="true" />
          <span className="story-count" aria-hidden="true">Contact</span>
        </div>
      </div>

      <div className="wrap invite-grid">
        <div className="invite-intro">
          <Split className="mega" text="Invite Nandita to _speak._" />
          <p className="lead" data-reveal>
            Planning an event for women, or a session for your team? Tell me the date,
            the audience, and what you have in mind. You don&rsquo;t need to book a call first.
          </p>
          <div className="invite-tiles" data-reveal>
            <div className="invite-direct">
              <p className="label">Or write directly</p>
              <a className="invite-mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
            <p className="invite-where">
              I have spoken at sessions for cancer patients — and I&rsquo;d love to speak at yours.
              <span className="invite-sign">— Nandita</span>
            </p>
          </div>
        </div>

        <div className="invite-form" data-reveal>
          {sent ? (
            <div className="form-success" role="status">
              <p className="label">Enquiry drafted</p>
              <h3>Thank you.</h3>
              <p>Your enquiry is on its way. Nandita will get back to you soon.</p>
              <button className="ghostlink" type="button" onClick={() => setSent(false)}>Send another enquiry</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-head">
                <h3>Send an enquiry</h3>
                <p>No need to book a call first.</p>
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="name">Your name</label>
                  <input id="name" name="name" type="text" required autoComplete="name" />
                </div>
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" required autoComplete="email" />
                </div>
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="org">Organisation / event</label>
                  <input id="org" name="org" type="text" autoComplete="organization" />
                </div>
                <div className="field">
                  <label htmlFor="date">Date or timing</label>
                  <input id="date" name="date" type="text" placeholder="e.g. March 2027" />
                </div>
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="audience">Audience &amp; size</label>
                  <input id="audience" name="audience" type="text" placeholder="e.g. 80 women" />
                </div>
                <div className="field">
                  <label htmlFor="format">Format</label>
                  <select id="format" name="format" defaultValue="In person">
                    <option>In person</option>
                    <option>Online</option>
                    <option>Either / not sure yet</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label htmlFor="message">What do you have in mind?</label>
                <textarea id="message" name="message" rows="3" />
              </div>
              <div className="form-foot">
                <Button type="submit">Send enquiry</Button>
                <p className="form-note">I usually reply within a few days.</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
