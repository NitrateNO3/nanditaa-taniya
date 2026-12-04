import { useState } from 'react'
import { faqs } from '../content/home.js'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section className="section faq" id="faq" aria-label="Frequently asked questions">
      <div className="wrap faq-grid">
        <div className="faq-aside reveal">
          <p className="label">Good to know</p>
          <h2 className="title-1">Questions organisers <em>ask.</em></h2>
          <p className="faq-lede">A few things people usually want to know before they reach out.</p>
        </div>

        <div className="faq-list reveal">
          {faqs.map((f, i) => {
            const isOpen = i === open
            return (
              <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={f.q}>
                <h3>
                  <button
                    className="faq-q"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{f.q}</span>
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
