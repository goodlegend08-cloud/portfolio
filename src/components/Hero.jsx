import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import GalleryTunnel from './GalleryTunnel'
import TypewriterText from './TypewriterText'
import { site } from '../data/content'

export default function Hero({ ready = false }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const yFront = useTransform(scrollYProgress, [0, 1], [0, 60])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1])

  const nameOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0])
  const nameY = useTransform(scrollYProgress, [0, 0.45], [0, -30])
  const roleOpacity = useTransform(scrollYProgress, [0.08, 0.53], [1, 0])
  const roleY = useTransform(scrollYProgress, [0.08, 0.53], [0, -30])
  const taglineOpacity = useTransform(scrollYProgress, [0.16, 0.61], [1, 0])
  const taglineY = useTransform(scrollYProgress, [0.16, 0.61], [0, -30])
  const buttonsOpacity = useTransform(scrollYProgress, [0.24, 0.7], [1, 0])
  const buttonsY = useTransform(scrollYProgress, [0.24, 0.7], [0, -30])

  return (
    <section ref={ref} className="hero" id="home">
      <div className="hero-bg">
        <GalleryTunnel />
        <motion.div className="hero-bg-overlay" style={{ scale: bgScale }} />
      </div>

      <motion.div style={{ y: yFront }} className="hero-inner">
        {ready && (
          <motion.div style={{ opacity: nameOpacity, y: nameY }}>
            <TypewriterText
              className="hero-name"
              text={site.name}
              tag="h1"
              color="#f2f2f5"
              cursorColor="#6c5ce7"
              speed={140}
              delay={0}
              font={{
                fontFamily: 'Space Grotesk, Inter, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(3rem, 10vw, 6.5rem)',
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                textAlign: 'center',
              }}
            />
          </motion.div>
        )}
        {ready && (
          <motion.div
            className="hero-role"
            style={{ opacity: roleOpacity, y: roleY }}
          >
            <TypewriterText
            text={site.role}
            tag="p"
            color="#9a9aa8"
            cursorColor="#6c5ce7"
            speed={80}
            delay={500}
            font={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 'clamp(1.15rem, 3vw, 1.6rem)',
              fontWeight: 500,
              letterSpacing: '0.01em',
              lineHeight: 1.5,
              textAlign: 'center',
            }}
          />
          </motion.div>
        )}
        {ready && (
          <motion.div
            className="hero-tagline"
            style={{ opacity: taglineOpacity, y: taglineY }}
          >
            <TypewriterText
            text={site.tagline}
            tag="p"
            color="#9a9aa8"
            cursorColor="#6c5ce7"
            speed={70}
            delay={1000}
            font={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 'clamp(1.05rem, 2.4vw, 1.35rem)',
              lineHeight: '1.7',
              letterSpacing: '0.01em',
              textAlign: 'center',
              fontWeight: 400,
            }}
          />
          </motion.div>
        )}
        <motion.div
          className="hero-actions"
          style={{ opacity: buttonsOpacity, y: buttonsY }}
        >
          <a className="btn btn-primary" href="#projects">
            View my work
          </a>
          <a className="btn btn-ghost" href="#contact">
            Get in touch
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
