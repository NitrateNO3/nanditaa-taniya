import { useState } from 'react'
import { EMAIL, faqs } from '../content/home.js'
import { Split } from './ui.jsx'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section className="section faq on-paper" id="faq" aria-label="Frequently asked questions">
      <div className="wrap">
        <div className="story-top" data-reveal>
          <p className="label">Good to know</p>
          <span className="story-rule" aria-hidden="true" />
          <span className="story-count" aria-hidden="true">{String(faqs.length).padStart(2, '0')} questions</span>
        </div>
      </div>

      <div className="wrap faq-grid">
        <div className="faq-aside">
          <Split className="mega faq-title" text="Questions organisers _ask._" />
          <p className="faq-lede" data-reveal>A few things people usually want to know before they reach out.</p>
          <div className="faq-more" data-reveal>
            <p className="label">Something else?</p>
            <a className="faq-mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </div>

        <div className="faq-list">
          {faqs.map((f, i) => {
            const isOpen = i === open
            return (
              <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={f.q} data-reveal>
                <h3>
                  <button
                    className="faq-q"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className="faq-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <span className="faq-t">{f.q}</span>
                    <span className="faq-icon" aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq-a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                  <div className="faq-a-in"><p>{f.a}</p></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
