// "The hardest year": a grid of days in treatment (faint), with one steady
// copper thread running through them — the music she kept for herself.
// A bright note travels the thread: the small thing that never stopped.
const DOTS = []
for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) DOTS.push({ x: 30 + c * 40, y: 25 + r * 40 })

// one steady thread, running across the whole year — a gentle undulation, not a decline
const KEPT = [
  { x: 30, y: 105 }, { x: 70, y: 85 }, { x: 110, y: 118 }, { x: 150, y: 92 },
  { x: 190, y: 120 }, { x: 230, y: 96 }, { x: 270, y: 108 },
]
const THREAD =
  'M30 105 C50 96 54 90 70 85 C90 80 96 112 110 118 C130 122 138 100 150 92 ' +
  'C168 84 176 116 190 120 C210 124 216 102 230 96 C248 92 256 104 270 108'

export default function KeptThread() {
  return (
    <div className="kept reveal d2" data-draw role="img"
      aria-label="A year of treatment, drawn as faint days, with one steady copper thread running through it — the music she kept for herself.">
      <p className="kept-eyebrow">The hardest year</p>
      <svg className="kept-svg" viewBox="0 0 300 210" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <g className="kept-days">
          {DOTS.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r="2.2" style={{ animationDelay: `${(i % 7) * 0.12 + Math.floor(i / 7) * 0.2}s` }} />
          ))}
        </g>

        <path id="kept-path" className="kept-thread" d={THREAD} pathLength="1" />

        <g className="kept-notes">
          {KEPT.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r="4.4" style={{ animationDelay: `${i * 0.32}s` }} />
          ))}
        </g>

        {/* the small thing that never stopped — a note travelling the thread */}
        <circle className="kept-travel" r="3.4">
          <animateMotion dur="7s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#kept-path" />
          </animateMotion>
        </circle>
      </svg>
      <p className="kept-cap"><span>Online music classes</span> — kept up, right through treatment</p>
    </div>
  )
}
