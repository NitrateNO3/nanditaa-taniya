import { Arrow } from './icons.jsx'

export default function Book() {
  return (
    <section className="section paper book-section" id="book">
      <div className="wrap">
        <div className="bk-panel reveal">
          <span className="bk-glow" aria-hidden="true" />

          <div className="bk-cover-wrap">
            <div className="bk-cover" aria-label="Silent Screams, a memoir by Nandita Thakur">
              <span className="bk-flame" aria-hidden="true" />
              <span className="bk-c-author">Nandita Thakur</span>
              <span className="bk-c-rule" />
              <span className="bk-c-title">Silent<br />Screams</span>
              <span className="bk-c-sub">A memoir</span>
            </div>
          </div>

          <div className="bk-info" data-stagger>
            <p className="eyebrow reveal">Chapter 06 &mdash; Silent Screams</p>
            <h2 className="bk-head reveal">I gave the silence <em>words.</em></h2>
            <p className="bk-body reveal">
              I wrote <i>Silent Screams</i> to put difficult experiences into words, and to
              find some closure. Writing it is part of why I can speak openly about hard
              things today.
            </p>
            <div className="bk-meta reveal">
              <span className="bk-mchip">Memoir</span>
              <span className="bk-mchip">Written by Nandita</span>
              <span className="bk-mchip">On Amazon</span>
            </div>
            <div className="bk-actions reveal">
              <a className="btn-primary" href="https://www.amazon.in/Silent-Screams-Nandita-Thakur-ebook/dp/B0CFYQCY1N/" target="_blank" rel="noopener noreferrer" data-cursor="Read">
                Read it on Amazon <Arrow />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
