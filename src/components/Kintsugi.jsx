// Kintsugi: a whole form, broken and rejoined with gold. The seams draw
// themselves in as you scroll — rebuilt more than once, mended in copper.
const CRACKS = [
  { d: 'M150 22 C142 70 170 104 140 150 C150 196 132 214 120 278', b: 0, s: 0.5 },
  { d: 'M24 128 C86 142 120 120 150 128 C200 140 214 150 278 138', b: 0.22, s: 0.5 },
  { d: 'M150 128 C184 160 198 186 220 214 C236 234 244 250 252 270', b: 0.46, s: 0.42 },
  { d: 'M140 150 C104 170 84 188 58 206', b: 0.6, s: 0.4 },
]
const NODES = [{ x: 150, y: 128 }, { x: 140, y: 150 }, { x: 150, y: 22 }]

export default function Kintsugi() {
  return (
    <div className="kin reveal" data-draw role="img"
      aria-label="A whole form, broken and rejoined with gold seams — rebuilt more than once.">
      <span className="kin-glow" aria-hidden="true" />
      <svg className="kin-svg" viewBox="0 0 300 300" aria-hidden="true">
        <circle className="kin-ring" cx="150" cy="150" r="132" />
        {CRACKS.map((c, i) => (
          <path key={i} className="kin-crack" d={c.d} pathLength="1"
            style={{ '--b': c.b, '--s': c.s, animationDelay: `${i * 0.5}s` }} />
        ))}
        {NODES.map((n, i) => (
          <circle key={i} className="kin-node" cx={n.x} cy={n.y} r="3.4"
            style={{ animationDelay: `${0.8 + i * 0.4}s` }} />
        ))}
      </svg>
    </div>
  )
}
