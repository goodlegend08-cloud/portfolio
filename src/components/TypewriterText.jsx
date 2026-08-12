import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

export default function TypewriterText({
  text,
  tag = 'h2',
  font,
  color = '#f2f2f5',
  cursorColor = '#6c5ce7',
  speed = 140,
  delay = 0,
  once = true,
  className,
  style,
  ...rest
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once, margin: '-80px' })
  const prefersReducedMotion = useReducedMotion()

  const [typed, setTyped] = useState('')
  const startedRef = useRef(false)

  useEffect(() => {
    if (!inView) return
    if (startedRef.current) return
    startedRef.current = true

    const chars = Array.from(text)
    setTyped('')

    const timeouts = []
    chars.forEach((_, i) => {
      timeouts.push(
        setTimeout(() => {
          setTyped(chars.slice(0, i + 1).join(''))
        }, delay + i * speed)
      )
    })

    return () => timeouts.forEach(clearTimeout)
  }, [inView, text, speed, delay])

  if (prefersReducedMotion) {
    const Tag = tag
    return (
      <div ref={ref} className={className} style={style} {...rest}>
        <Tag
          style={{
            ...font,
            color,
            margin: 0,
            userSelect: 'none',
          }}
        >
          {text}
        </Tag>
      </div>
    )
  }

  const Tag = tag
  return (
    <div ref={ref} className={className} style={style} {...rest}>
      <Tag
        aria-label={text}
        style={{
          ...font,
          color,
          margin: 0,
          userSelect: 'none',
        }}
      >
        <span aria-hidden="true">{typed}</span>
        <span
          aria-hidden="true"
          style={{
            color: cursorColor,
            animation: 'typewriter-blink 0.9s step-end infinite',
          }}
        >
          {typed.length < text.length ? '|' : ' '}
        </span>
      </Tag>
    </div>
  )
}
