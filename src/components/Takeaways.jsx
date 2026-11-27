const ITEMS = [
  {
    k: '01',
    t: 'A question to sit with',
    b: 'Not advice — a question. Which decision could you start making for yourself?',
  },
  {
    k: '02',
    t: 'A next step that feels doable',
    b: 'Something manageable to try, not a grand plan you have to live up to.',
  },
  {
    k: '03',
    t: 'An honest story, not a promise',
    b: 'Nandita shares her own experience. She isn’t a therapist or adviser, and her talks don’t promise a particular result.',
  },
]

export default function Takeaways() {
  return (
    <section className="section takeaways-sec" id="takeaways" aria-label="What the audience leaves with">
      <span className="tk-flame" aria-hidden="true" />
      <div className="wrap">
        <div className="tk-head reveal">
          <p className="eyebrow">What the audience leaves with</p>
          <h2 className="section-title tk-title">Something <em>real</em> to take away.</h2>
        </div>

        <div className="tk-grid reveal" data-stagger>
          {ITEMS.map((it) => (
            <article className="tk-card" key={it.k}>
              <span className="tk-n">{it.k}</span>
              <h3 className="tk-t">{it.t}</h3>
              <p className="tk-b">{it.b}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
