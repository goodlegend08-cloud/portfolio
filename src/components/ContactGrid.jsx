import { useEffect, useMemo, useRef, useState } from 'react'

const DURATION = 200
const LEAVE_DELAY = 200

const CSS = `
.contact-grid-card {
  transition: all ${DURATION}ms ease;
  cursor: pointer;
}
.contact-grid-card svg {
  opacity: 0.5;
  transition: all ${DURATION}ms ease;
  width: 36px;
  height: 36px;
}
.contact-grid-card:hover svg {
  opacity: 1;
}
.contact-grid-card-big {
  transform: scale(1.12) translateZ(15px);
}
.contact-grid-card-small {
  transform: scale(1.04) translateZ(5px);
}
.contact-grid-card:hover {
  border-color: var(--cg-color);
  background: #111118;
}
.contact-grid-card:hover svg {
  filter: drop-shadow(0 0 8px var(--cg-color));
}
`

const CARDS = [
  {
    id: 'email',
    href: 'mailto:johnmatthewgarcia0108@gmail.com',
    label: 'Email',
    color: '#EA4335',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    ),
  },
  {
    id: 'telegram',
    href: 'https://t.me/ITmatt08',
    label: 'Telegram',
    color: '#0088CC',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
  {
    id: 'github',
    href: 'https://github.com/goodlegend08-cloud',
    label: 'GitHub',
    color: '#FFFFFF',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    href: 'https://www.linkedin.com/in/john-matthew-garcia-05bbbb411',
    label: 'LinkedIn',
    color: '#0A66C2',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
]

const cols = 4
const count = CARDS.length

export default function ContactGrid() {
  const [hovered, setHovered] = useState(null)
  const leaveTimer = useRef(null)

  useEffect(() => {
    return () => {
      if (leaveTimer.current) clearTimeout(leaveTimer.current)
    }
  }, [])

  const neighbours = useMemo(() => {
    if (hovered === null) return []
    const out = []
    if (hovered % cols !== 0) out.push(hovered - 1)
    if (hovered % cols !== cols - 1) out.push(hovered + 1)
    out.push(hovered - cols)
    out.push(hovered + cols)
    return out.filter((n) => n >= 0 && n < count)
  }, [hovered])

  const onEnter = (i) => {
    if (leaveTimer.current) {
      clearTimeout(leaveTimer.current)
      leaveTimer.current = null
    }
    setHovered(i)
  }

  const onLeave = () => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current)
    leaveTimer.current = setTimeout(() => setHovered(null), LEAVE_DELAY)
  }

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '10px 0',
        boxSizing: 'border-box',
        perspective: '1200px',
      }}
    >
      <style>{CSS}</style>
      <div
        onPointerLeave={onLeave}
        className="contact-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: '14px',
          width: '100%',
          maxWidth: '480px',
        }}
      >
        {CARDS.map((card, i) => {
          const isBig = hovered === i
          const isSmall = !isBig && neighbours.includes(i)
          return (
            <a
              key={card.id}
              href={card.href}
              target={card.id === 'email' ? undefined : '_blank'}
              rel={card.id === 'email' ? undefined : 'noreferrer'}
              onPointerEnter={() => onEnter(i)}
              className={[
                'contact-grid-card',
                isBig && 'contact-grid-card-big',
                isSmall && 'contact-grid-card-small',
              ]
                .filter(Boolean)
                .join(' ')}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                padding: '22px 12px',
                background: '#0a0a0f',
                border: `1px solid ${isBig ? card.color + '50' : '#292929'}`,
                borderRadius: '12px',
                textDecoration: 'none',
                color: isBig ? card.color : '#666',
                transition: `all ${DURATION}ms ease`,
                zIndex: isBig ? count + 1 : i + 1,
                '--cg-color': card.color,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isBig ? card.color : '#555',
                  transition: `all ${DURATION}ms ease`,
                }}
              >
                {card.icon}
              </div>
              <span
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  transition: `all ${DURATION}ms ease`,
                  color: isBig ? card.color : '#555',
                }}
              >
                {card.label}
              </span>
            </a>
          )
        })}
      </div>
    </div>
  )
}
