// Shared building blocks.

export const Arrow = () => (
  <svg className="arrow" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M5 15 15 5M7 5h8v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

// Headline split into words for the 3D flip-in. Wrap a run in _underscores_
// to set it in the italic serif accent: "Life didn't fall apart _once._"
export function Split({ as: Tag = 'h2', text, className = '', decorative = false, ...rest }) {
  let em = false
  const words = text.split(' ').map((raw, i) => {
    let w = raw
    if (w.startsWith('_')) { em = true; w = w.slice(1) }
    const isEm = em
    if (w.endsWith('_')) { em = false; w = w.slice(0, -1) }
    return (
      <span className={`w${isEm ? ' em' : ''}`} key={i}>
        <span>{w}</span>
      </span>
    )
  })
  return (
    <Tag className={`split ${className}`} aria-label={decorative ? undefined : text.replace(/_/g, '')} aria-hidden={decorative || undefined} {...rest}>
      {words.map((w, i) => [w, i < words.length - 1 ? ' ' : null])}
    </Tag>
  )
}

export function Chapter({ n, children, ...rest }) {
  return (
    <p className="chapter" {...rest}>
      <span className="chapter-n">{n}</span>
      <span>{children}</span>
    </p>
  )
}

export function Button({ href, children, variant = 'copper', type, className = '', ...rest }) {
  const cls = `btn btn-${variant} ${className}`
  const inner = (
    <>
      <span className="btn-label">{children}</span>
      <span className="btn-icon"><Arrow /></span>
    </>
  )
  return href
    ? <a className={cls} href={href} {...rest}>{inner}</a>
    : <button className={cls} type={type || 'button'} {...rest}>{inner}</button>
}

// Spinning circular label — the stage "seal".
export function Seal({ href, text = 'Invite her to speak ✦ Invite her to speak ✦ ', className = '' }) {
  return (
    <a className={`seal ${className}`} href={href} aria-label="Invite her to speak">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs><path id="seal-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
        <text><textPath href="#seal-path" textLength="486">{text}</textPath></text>
      </svg>
      <span className="seal-core"><Arrow /></span>
    </a>
  )
}

export function Marquee({ items, className = '', reverse = false }) {
  const row = [...items, ...items]
  return (
    <div className={`marquee ${reverse ? 'is-reverse' : ''} ${className}`} aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <div className="marquee-row" key={k}>
            {row.map((t, i) => (
              <span className="marquee-item" key={i}>{t}<i className="marquee-star">✦</i></span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
