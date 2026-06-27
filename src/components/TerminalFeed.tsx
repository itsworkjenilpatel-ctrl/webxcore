import { useEffect, useState } from 'react'

const entries = [
  { tag: 'bot', name: 'moderation-suite-v3', status: 'indexed' },
  { tag: 'tool', name: 'embed-builder-cli', status: 'indexed' },
  { tag: 'template', name: 'dashboard-panel-ui', status: 'indexed' },
  { tag: 'bot', name: 'ticket-system-pro', status: 'indexed' },
  { tag: 'theme', name: 'pterodactyl-arix', status: 'indexed' },
  { tag: 'tool', name: 'auto-responder-core', status: 'indexed' },
]

export default function TerminalFeed() {
  const [visible, setVisible] = useState(0)

  useEffect(() => {
    if (visible >= entries.length) return
    const t = setTimeout(() => setVisible((v) => v + 1), 420)
    return () => clearTimeout(t)
  }, [visible])

  return (
    <div className="term">
      <div className="term-bar">
        <span className="term-dot" />
        <span className="term-dot" />
        <span className="term-dot" />
        <span className="term-title mono">resource_index.sh</span>
      </div>
      <div className="term-body mono">
        <p className="term-line term-prompt">
          <span className="term-prompt-symbol">$</span> synora --scan ./library
        </p>
        {entries.slice(0, visible).map((e, i) => (
          <p className="term-line term-entry" key={i}>
            <span className={`term-tag term-tag-${e.tag}`}>{e.tag}</span>
            <span className="term-name">{e.name}</span>
            <span className="term-status">{e.status}</span>
          </p>
        ))}
        {visible >= entries.length && (
          <p className="term-line term-done">
            <span className="term-prompt-symbol">✓</span> 6 resources ready — all free, all open
          </p>
        )}
        <span className="term-cursor" aria-hidden="true" />
      </div>
    </div>
  )
}
