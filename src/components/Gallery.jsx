// Drop real photos into public/img and fill in `src` below — each filled slot
// becomes a real photo tile automatically. Keep `src: null` for an open slot.
const PHOTOS = [
  { src: '/img/nandita-hero.jpg', label: 'Candid', cls: 't1' },
  { src: null, label: 'On stage', cls: 't2' },
  { src: null, label: 'With an audience', cls: 't3' },
  { src: null, label: 'At an event', cls: 't4' },
]

export default function Gallery() {
  return (
    <section className="section gallery-sec" id="glimpse" aria-label="A glimpse">
      <div className="wrap">
        <div className="gl-head reveal">
          <div>
            <p className="eyebrow">A glimpse</p>
            <h2 className="section-title gl-title">Moments from the <em>room.</em></h2>
          </div>
          <p className="gl-sub">Keynotes, sessions, and the quiet work in between.</p>
        </div>

        <div className="gl-grid reveal" data-stagger>
          {PHOTOS.map((p) =>
            p.src ? (
              <figure className={`gl-tile gl-photo ${p.cls}`} key={p.label}>
                <img src={p.src} alt={`Nandita Thakur — ${p.label.toLowerCase()}`} loading="lazy" />
                <figcaption className="gl-cap">{p.label}</figcaption>
              </figure>
            ) : (
              <div className={`gl-tile gl-slot ${p.cls}`} key={p.label}>
                <span className="gl-flame" aria-hidden="true" />
                <span className="gl-slot-label">{p.label}</span>
                <span className="gl-slot-hint">Photo to add</span>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  )
}
