import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

export default function ParallaxBackground({ src, speed = 0.15 }) {
  const ref = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${speed * 100}%`, `${speed * 100}%`],
  )

  return (
    <div ref={ref} className="parallax-bg" aria-hidden="true">
      <motion.img src={src} alt="" style={prefersReducedMotion ? {} : { y }} />
    </div>
  )
}
