import { Arrow } from './icons.jsx'

const WORDS = ['What', 'do', 'I', 'do', 'now?']

export default function TheQuestion() {
  return (
    <section className="question" id="turning" aria-label="The turning point">
      <span className="tp-spot" aria-hidden="true" />
      <span className="tp-aurora" aria-hidden="true"><span className="tp-blob b1" /><span className="tp-blob b2" /></span>

      <div className="tp-wrap">
        <p className="eyebrow tp-eyebrow reveal">Chapter 02 &mdash; The turning point</p>

        <h2 className="tp-big words" aria-label="What do I do now?">
          {WORDS.map((w, i) => (
            <span className={`w${i === WORDS.length - 1 ? ' accent' : ''}`} style={{ '--wi': i }} key={i}>
              <span>{w}</span>{i < WORDS.length - 1 ? ' ' : ''}
            </span>
          ))}
        </h2>

        <span className="tp-line reveal d2" aria-hidden="true" />

        <p className="tp-answer reveal d2">
          I know what it is to look at your life and ask that question.{' '}
          <em>That is why I speak.</em>
        </p>

        <a className="tp-cta reveal d3" href="#invite" data-cursor="Invite">
          Invite her to speak <Arrow />
        </a>
      </div>
    </section>
  )
}
