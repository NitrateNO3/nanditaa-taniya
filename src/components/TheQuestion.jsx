import { Chapter, TextLink } from './ui.jsx'

// The one full-bleed dark spread in the story: the question, set very large.
export default function TheQuestion() {
  return (
    <section className="section question on-ink" id="turning" aria-label="The turning point">
      <div className="wrap question-grid">
        <Chapter n="02" className="reveal">The turning point</Chapter>

        <h2 className="question-big reveal">
          What do <br className="q-br" />I do <em>now?</em>
        </h2>

        <div className="question-answer reveal">
          <p>
            I know what it is to look at your life and ask that question.{' '}
            <em>That is why I speak.</em>
          </p>
          <TextLink href="#invite">Invite her to speak</TextLink>
        </div>
      </div>
    </section>
  )
}
