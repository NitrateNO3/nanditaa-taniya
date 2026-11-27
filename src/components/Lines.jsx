// Renders text as masked lines that rise into view one after another.
// `lines` is an array of strings or JSX; add className for styling variants.
export default function Lines({ lines, className = '', as: Tag = 'div' }) {
  return (
    <Tag className={`lines ${className}`}>
      {lines.map((line, i) => (
        <span className="ln" key={i}>
          <span style={{ '--i': i }}>{line}</span>
        </span>
      ))}
    </Tag>
  )
}
