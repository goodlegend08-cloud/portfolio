import { motion } from 'framer-motion'
import TypewriterText from './TypewriterText'
import StarBurst from './StarBurst'
import ContactGrid from './ContactGrid'

export default function Contact() {
  return (
    <section id="contact">
      <div className="contact-bg" aria-hidden="true">
        <StarBurst
          color="#6C5CE7"
          centerX={50}
          centerY={110}
          starCount={120}
          speed={10}
          starSize={12}
          opacity={45}
          flowerIntensity={14}
          twinkleSpeed={4}
        />
        <div className="contact-bg-overlay" />
      </div>
      <div className="container contact-inner">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: '-100px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="section-eyebrow">Contact</p>
          <TypewriterText
            className="section-title"
            text="Let's build something together"
            tag="h2"
            once={false}
            font={{
              fontFamily: 'Space Grotesk, Inter, sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              letterSpacing: '-0.02em',
              lineHeight: 1.15,
              textAlign: 'center',
            }}
          />
          <p className="section-sub" style={{ marginInline: 'auto' }}>
            I'm currently open to freelance work and new opportunities. Drop me a
            message and I'll get back to you as soon as I can.
          </p>
          <ContactGrid />
        </motion.div>
      </div>
    </section>
  )
}
