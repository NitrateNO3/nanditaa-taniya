// Small shared pieces of the design system: one arrow, one chapter marker,
// one button and one text link — every section composes from these.

export const Arrow = () => (
  <svg className="arrow" width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
    <path d="M0 6h16M11.5 1.5 16 6l-4.5 4.5" stroke="currentColor" strokeWidth="1.25" />
  </svg>
)

// "Chapter 03 — Rebuilt more than once": the running label that numbers the story.
export function Chapter({ n, children, className = '' }) {
  return (
    <p className={`chapter ${className}`}>
      {n && <span className="chapter-n">{n}</span>}
      <span className="chapter-t">{children}</span>
    </p>
  )
}

export function Button({ href, children, variant = 'solid', type, className = '', ...rest }) {
  const cls = `btn btn-${variant} ${className}`
  const inner = (
    <>
      <span>{children}</span>
      <Arrow />
    </>
  )
  return href ? (
    <a className={cls} href={href} {...rest}>{inner}</a>
  ) : (
    <button className={cls} type={type || 'button'} {...rest}>{inner}</button>
  )
}

export function TextLink({ href, children, className = '', ...rest }) {
  return (
    <a className={`textlink ${className}`} href={href} {...rest}>
      <span>{children}</span>
      <Arrow />
    </a>
  )
}
