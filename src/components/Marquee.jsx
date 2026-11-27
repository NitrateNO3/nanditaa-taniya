// Kinetic marquee of her speaking themes — an award-site ribbon, scroll-paused on hover.
const ITEMS = [
  'Believing in yourself again',
  'Having an identity of your own',
  'Building independence',
  'Living through uncertainty',
  'Finding enjoyment again',
]

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <div className="marquee" aria-label="What Nandita speaks about">
      <div className="marquee-track" aria-hidden="true">
        {row.map((t, i) => (
          <span className="marquee-item" key={i}>
            {t}
            <span className="marquee-sep" />
          </span>
        ))}
      </div>
    </div>
  )
}
