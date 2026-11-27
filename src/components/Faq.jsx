import { useState } from 'react'
import { faqs } from '../content/home.js'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section className="section" id="faq" aria-label="Frequently asked questions">
      <div className="wrap faq-grid">
        <div className="faq-aside reveal">
          <p className="eyebrow">Good to know</p>
          <h2 className="section-title" style={{ marginTop: '1rem' }}>
            Questions organisers <em>ask.</em>
          </h2>
          <p className="lede" style={{ marginTop: '1.1rem' }}>
            A few things people usually want to know before they reach out.
          </p>
        </div>

        <div className="faq-list reveal d1">
          {faqs.map((f, i) => {
            const isOpen = i === open
            return (
              <div className={`faq-item${isOpen ? ' open' : ''}`} key={f.q}>
                <button
                  className="faq-q"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  {f.q}
                  <span className="faq-icon" aria-hidden="true" />
                </button>
                <div className="faq-a">
                  <div className="inner">{f.a}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
