import { useRef } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import Text3DFlip from './Text3DFlip'

export default function FlipText({
  text,
  tag = 'h2',
  font,
  color = '#f2f2f5',
  flipColor = '#6c5ce7',
  className,
  style,
  once = true,
  ...rest
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once, margin: '-80px' })
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    const Tag = tag
    return (
      <div ref={ref} className={className} style={style}>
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

  return (
    <div ref={ref} className={className} style={style}>
      {inView && (
        <Text3DFlip
          text={text}
          tag={tag}
          font={font}
          color={color}
          flipColor={flipColor}
          animation="enter"
          {...rest}
        />
      )}
    </div>
  )
}
