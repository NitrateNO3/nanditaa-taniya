import { PlayIcon } from './icons.jsx'

// Her voice blooming outward: a radial equalizer ringing a central portrait,
// turning slowly like a record while each bar pulses like a sung note.
const N = 68
const RAYS = Array.from({ length: N }, (_, i) => {
  const a = (i * 360) / N
  // smooth, organic base lengths (two sines) so the ring reads musical, not random
  const base = 26 + 22 * (0.5 + 0.5 * Math.sin(i * 0.55)) + 16 * (0.5 + 0.5 * Math.sin(i * 1.9 + 1))
  return {
    a,
    len: Math.round(base),
    d: ((i % 13) * 0.11).toFixed(2),
    dur: (1.15 + (i % 6) * 0.13).toFixed(2),
  }
})

export default function VoiceBloom() {
  return (
    <div className="bloom reveal d2" role="img"
      aria-label="Nandita's voice blooming outward — she kept singing through treatment.">
      <div className="bloom-stage">
        <span className="bloom-ripple" style={{ animationDelay: '0s' }} />
        <span className="bloom-ripple" style={{ animationDelay: '1.3s' }} />
        <span className="bloom-ripple" style={{ animationDelay: '2.6s' }} />

        <div className="bloom-eq" aria-hidden="true">
          {RAYS.map((r, i) => (
            <span className="ray" key={i}
              style={{ '--a': `${r.a}deg`, '--len': `${r.len}px`, '--d': `${r.d}s`, '--dur': `${r.dur}s` }}>
              <b />
            </span>
          ))}
        </div>

        <div className="bloom-core">
          <img src="/img/nandita-hero.jpg" alt="Nandita Thakur" />
          <span className="bloom-ov" aria-hidden="true" />
          <span className="bloom-ring" aria-hidden="true" />
          <button className="bloom-play" aria-label="Play Nandita's music — coming soon">
            <PlayIcon />
          </button>
        </div>
      </div>
      <p className="bloom-cap">Her music — video coming soon</p>
    </div>
  )
}
