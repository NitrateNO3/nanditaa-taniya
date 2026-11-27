// Base tone + living background (drifting copper auras + fine particle shimmer)
// + fine grain + scroll progress. Section backgrounds carry the dark/light
// narrative on top of this; the living layer glows through on both.
export default function BackgroundCanvas() {
  return (
    <>
      <div className="bg-canvas" aria-hidden="true" />
      <div className="living" aria-hidden="true">
        <span className="aura a1" />
        <span className="aura a2" />
        <span className="aura a3" />
        <span className="spark s1" />
        <span className="spark s2" />
      </div>
      <div className="grain" aria-hidden="true" />
      <div className="progress" aria-hidden="true" />
    </>
  )
}
