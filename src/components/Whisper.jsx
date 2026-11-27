export default function Whisper() {
  return (
    <section className="section whisper" id="story">
      <span className="wh-glow" aria-hidden="true" />

      <div className="whisper-inner">
        <div className="whisper-text">
          <p className="eyebrow whisper-eyebrow reveal">Chapter 01 &mdash; Where it begins</p>
          <h2 className="whisper-title reveal d1">For years, my world had <em>edges.</em></h2>
          <p className="whisper-body reveal d2">
            I married young, became a mother early, and never finished college. For years,
            my whole world was my family and my home — a handful of roles that held my days.
          </p>
          <p className="whisper-turn reveal d3">Until, quietly, something in me began to ask &mdash;</p>
        </div>

        <div className="wh-constellation fade-in" role="img" aria-label="Her early life: married young, a mother early, never finished college — home was the whole world.">
          <span className="wh-ring" aria-hidden="true" />
          <span className="wh-core" aria-hidden="true"><em>my family<br />&amp; my home</em></span>
          <span className="wh-edge e1"><span className="dot" />Married young</span>
          <span className="wh-edge e2"><span className="dot" />A mother, early</span>
          <span className="wh-edge e3"><span className="dot" />Never finished college</span>
          <span className="wh-edge e4"><span className="dot" />Home was the world</span>
        </div>
      </div>
    </section>
  )
}
