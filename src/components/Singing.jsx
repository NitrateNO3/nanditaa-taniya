const BARS = [38, 64, 46, 82, 54, 72, 40, 90, 50, 68, 44, 76, 36, 60]

const NOTES = [
  { c: '♪', x: '-7%', y: '16%', d: 0, dur: 7 },
  { c: '♫', x: '-12%', y: '54%', d: 1.6, dur: 8.2 },
  { c: '♩', x: '-4%', y: '82%', d: 3.1, dur: 6.6 },
  { c: '♬', x: '101%', y: '26%', d: 2.2, dur: 7.6 },
  { c: '♪', x: '103%', y: '66%', d: 4.1, dur: 8 },
]

const TAGS = ['Online music classes', 'Kept teaching through chemo', 'Finding enjoyment again']

export default function Singing() {
  return (
    <section className="section singing" id="singing" aria-label="I kept singing through chemotherapy">
      <div className="sg-wrap">
        <figure className="sg-media fade-in">
          <div className="sg-frame">
            <img src="/img/nandita-hero.jpg" alt="Nandita Thakur, motivational speaker for women" />
          </div>
          <span className="sg-chip">The hardest year</span>
          <span className="sg-wave" aria-hidden="true">
            {BARS.map((h, i) => (
              <i style={{ '--h': `${h}%`, '--d': `${i * 0.11}s` }} key={i} />
            ))}
          </span>
          <span className="sg-notes" aria-hidden="true">
            {NOTES.map((n, i) => (
              <i key={i} style={{ left: n.x, top: n.y, animationDelay: `${n.d}s`, animationDuration: `${n.dur}s` }}>{n.c}</i>
            ))}
          </span>
        </figure>

        <div className="sg-copy">
          <p className="eyebrow sg-kicker reveal">Chapter 04 &mdash; Still singing</p>
          <h2 className="sg-head reveal d1">
            I kept <em>singing</em> through chemotherapy.
          </h2>
          <p className="sg-quote reveal d2">
            That is how I cope — when something goes wrong, I start doing what needs to be done.
          </p>
          <p className="sg-note reveal d3">
            Living alone when I was diagnosed, I arranged my treatment before I even told
            my family — then carried on with my online music classes, right through
            chemotherapy.
          </p>
          <ul className="sg-tags reveal d3">
            {TAGS.map((t) => (
              <li key={t}><span className="sg-tag-ic" aria-hidden="true">{'♪'}</span>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
