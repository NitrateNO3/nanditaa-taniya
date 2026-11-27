// Animated "singing" waveform — the motif for Nandita keeping her voice.
const BARS = [0.30, 0.55, 0.80, 0.45, 1.0, 0.65, 0.35, 0.72, 0.9, 0.5, 0.78, 0.4,
  0.62, 0.95, 0.52, 0.3, 0.68, 0.85, 0.42, 0.6, 0.9, 0.5, 0.33, 0.7, 0.58]

export default function Waveform() {
  return (
    <div className="wave" aria-hidden="true">
      {BARS.map((h, i) => (
        <span
          key={i}
          style={{
            height: `${h * 100}%`,
            animationDelay: `${(i % 7) * 0.12}s`,
            animationDuration: `${1.3 + (i % 5) * 0.12}s`,
          }}
        />
      ))}
    </div>
  )
}
