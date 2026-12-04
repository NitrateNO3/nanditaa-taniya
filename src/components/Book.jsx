import { AMAZON_URL } from '../content/home.js'
import { Chapter, Button } from './ui.jsx'

export default function Book() {
  return (
    <section className="section book on-copper" id="book">
      <div className="wrap book-grid">
        <div className="book-stage reveal">
          {/* Typographic stand-in: replace with the real jacket image when available. */}
          <div className="book-cover" role="img" aria-label="Silent Screams, a memoir by Nandita Thakur">
            <span className="book-cover-mark" aria-hidden="true" />
            <span className="book-cover-title">Silent<br />Screams</span>
            <span className="book-cover-rule" aria-hidden="true" />
            <span className="book-cover-sub">A memoir</span>
            <span className="book-cover-author">Nandita Thakur</span>
          </div>
        </div>

        <div className="book-copy">
          <Chapter n="06" className="reveal">Silent Screams</Chapter>
          <h2 className="display reveal">I gave the silence <em>words.</em></h2>
          <p className="lead reveal">
            I wrote <i>Silent Screams</i> to put difficult experiences into words, and to
            find some closure. Writing it is part of why I can speak openly about hard
            things today.
          </p>
          <ul className="book-meta reveal">
            <li>Memoir</li>
            <li>Written by Nandita</li>
            <li>On Amazon</li>
          </ul>
          <div className="reveal">
            <Button href={AMAZON_URL} target="_blank" rel="noopener noreferrer" variant="paper">
              Read it on Amazon
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
