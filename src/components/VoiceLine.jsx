// The voice-line: a sung melodic trace drawn across a faint staff as you scroll.
// Held flat on the left (the held note), then breaking into a rising song.
// The glowing head "writes" the line; resonance rings bloom at the high notes.
const MELODY =
  'M0 132 L150 132 C232 132 250 70 332 88 C402 104 420 150 500 120 ' +
  'C560 98 586 46 660 74 C722 96 746 150 820 112 C882 86 918 48 1000 56'

// high notes where the voice lifts — rings + rising motes anchor here
const PEAKS = [
  { x: 332, y: 88, d: 0 },
  { x: 660, y: 74, d: 0.9 },
  { x: 958, y: 55, d: 1.8 },
]

export default function VoiceLine() {
  return (
    <div className="voiceline reveal d2" data-draw role="img"
      aria-label="A single sung melody line, held at first, then rising — her voice carried through treatment.">
      <svg className="vl-svg" viewBox="0 0 1000 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        {/* faint music staff */}
        <g className="vl-staff">
          {[44, 80, 116, 152, 188].map((y) => (
            <line key={y} x1="0" x2="1000" y1={y} y2={y} />
          ))}
        </g>

        {/* soft under-echo of the melody (resonance) */}
        <path className="vl-echo" d={MELODY} pathLength="1" />
        {/* the sung line, drawn by scroll */}
        <path className="vl-line" d={MELODY} pathLength="1" />

        {/* resonance rings at the high notes */}
        {PEAKS.map((p, i) => (
          <circle key={i} className="vl-ring" cx={p.x} cy={p.y} r="7"
            style={{ animationDelay: `${p.d}s` }} />
        ))}
      </svg>

      {/* note-motes rising off the high notes */}
      <span className="vl-motes" aria-hidden="true">
        {PEAKS.map((p, i) => (
          <span key={i} className="vl-mote"
            style={{ left: `${p.x / 10}%`, top: `${p.y / 2}%`, animationDelay: `${p.d + 0.4}s` }} />
        ))}
      </span>
    </div>
  )
}
