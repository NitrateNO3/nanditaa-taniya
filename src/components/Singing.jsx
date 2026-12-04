import { singingNotes } from '../content/home.js'
import Canvas3D from './Canvas3D.jsx'
import { Chapter, Split } from './ui.jsx'

const loadScene = () => import('../lib/waveScene.js')

export default function Singing() {
  return (
    <section className="section singing" id="singing" aria-label="I kept singing through chemotherapy">
      <Canvas3D load={loadScene} className="singing-canvas" />

      <div className="wrap singing-grid">
        <Chapter n="04" data-reveal>Still singing</Chapter>
        <Split className="mega singing-title" text="I kept _singing_ through chemotherapy." />

        <figure className="singing-quote" data-reveal>
          <blockquote>
            <p>That is how I cope — when something goes wrong, I start doing what needs to be done.</p>
          </blockquote>
        </figure>

        <div className="singing-note" data-reveal>
          <p className="label">The hardest year</p>
          <p>
            Living alone when I was diagnosed, I arranged my treatment before I even told
            my family — then carried on with my online music classes, right through
            chemotherapy.
          </p>
          <ul className="chips">
            {singingNotes.map((t) => <li key={t}><span aria-hidden="true">♪</span>{t}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
