const REBUILDS = [
  { n: '01', label: 'The marriage', line: 'I separated after eighteen years.' },
  { n: '02', label: 'My parents', line: 'Both had cancer at once. I lost my father while my mother was still in treatment.' },
  { n: '03', label: 'Then, me', line: 'I was diagnosed myself — and arranged my own treatment first.' },
]

export default function Rebuildings() {
  return (
    <section className="section rebuild" id="rebuild" aria-label="I have rebuilt more than once">
      <span className="rb2-halo" aria-hidden="true" />
      <div className="wrap rb2-wrap">
        <div className="rb2-head reveal">
          <p className="eyebrow">Chapter 03 &mdash; Rebuilt more than once</p>
          <h2 className="section-title rb2-title">Life didn&rsquo;t fall apart <em>once.</em></h2>
        </div>

        <ol className="rb2-track" data-stagger>
          {REBUILDS.map((r) => (
            <li className="rb2-step reveal" key={r.n}>
              <span className="rb2-node"><span className="rb2-n">{r.n}</span></span>
              <div className="rb2-card">
                <h3 className="rb2-label">{r.label}</h3>
                <p className="rb2-line">{r.line}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="rb2-payoff fade-in">
          And each time, it kept asking me to <em>begin again.</em>
        </p>
      </div>
    </section>
  )
}
