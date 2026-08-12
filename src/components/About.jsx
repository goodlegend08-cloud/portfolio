import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import TypewriterText from './TypewriterText'
import StatCounter from './StatCounter'
import InteractiveLines from './InteractiveLines'
import { about, site, skills, stats } from '../data/content'

const TABS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'stats', label: 'Stats' },
]

export default function About() {
  const ref = useRef(null)
  const [tab, setTab] = useState('about')
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const yVisual = useTransform(scrollYProgress, [0, 1], [60, -60])
  const yPhoto = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(py, [0, 1], [8, -8]), {
    stiffness: 140,
    damping: 18,
  })
  const rotateY = useSpring(useTransform(px, [0, 1], [-8, 8]), {
    stiffness: 140,
    damping: 18,
  })
  const spotX = useTransform(px, [0, 1], ['0%', '100%'])
  const spotY = useTransform(py, [0, 1], ['0%', '100%'])
  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${spotX} ${spotY}, rgba(108, 92, 231, 0.4), transparent 70%)`

  const onTiltMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - rect.left) / rect.width)
    py.set((e.clientY - rect.top) / rect.height)
  }

  const onTiltLeave = () => {
    px.set(0.5)
    py.set(0.5)
  }

  const onSkillMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty(
      '--mx',
      `${((e.clientX - rect.left) / rect.width) * 100}%`
    )
    e.currentTarget.style.setProperty(
      '--my',
      `${((e.clientY - rect.top) / rect.height) * 100}%`
    )
  }

  return (
    <section ref={ref} id="about">
      <InteractiveLines
        style={{ zIndex: 0 }}
        backgroundColor="rgb(10, 10, 15)"
        lineColor="rgba(108, 92, 231, 0.55)"
        lineWidth={0.5}
        minLines={60}
        maxLines={15}
        fade
        fadeIntensity={25}
      />
      <motion.div
        className="about-orb orb-a"
        animate={{ y: [0, -40, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />
      <motion.div
        className="about-orb orb-b"
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />
      <div className="container about-grid">
        <motion.div
          className="about-visual"
          style={{
            y: yVisual,
            rotateX,
            rotateY,
            transformPerspective: 800,
            transformStyle: 'preserve-3d',
          }}
          onMouseMove={prefersReducedMotion ? undefined : onTiltMove}
          onMouseLeave={prefersReducedMotion ? undefined : onTiltLeave}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, margin: '-100px' }}
        >
          <motion.img
            className="about-photo"
            src={about.image}
            alt={site.name}
            style={{ y: yPhoto }}
          />
          <motion.div
            className="about-spotlight"
            style={{ background: spotlight }}
            aria-hidden="true"
          />
        </motion.div>

        <motion.div
          className="about-copy"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: '-100px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="section-eyebrow">{about.heading}</p>
          <TypewriterText
            className="section-title"
            text={about.heading}
            tag="h2"
            once={false}
            font={{
              fontFamily: 'Space Grotesk, Inter, sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              letterSpacing: '-0.02em',
              lineHeight: 1.15,
              textAlign: 'left',
            }}
          />

          <div className="about-tabs" role="tablist" aria-label="About sections">
            {TABS.map((t, i) => (
              <button
                key={t.id}
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={tab === t.id}
                aria-controls={`panel-${t.id}`}
                tabIndex={tab === t.id ? 0 : -1}
                className={`about-tab${tab === t.id ? ' active' : ''}`}
                onClick={() => setTab(t.id)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                    e.preventDefault()
                    const next = (i + 1) % TABS.length
                    setTab(TABS[next].id)
                  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                    e.preventDefault()
                    const prev = (i - 1 + TABS.length) % TABS.length
                    setTab(TABS[prev].id)
                  } else if (e.key === 'Home') {
                    e.preventDefault()
                    setTab(TABS[0].id)
                  } else if (e.key === 'End') {
                    e.preventDefault()
                    setTab(TABS[TABS.length - 1].id)
                  }
                }}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="about-panel" role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                {tab === 'about' && (
                  <>
                    {about.paragraphs.map((paragraph, i) => (
                      <TypewriterText
                        key={paragraph}
                        text={paragraph}
                        tag="p"
                        color="#9a9aa8"
                        speed={18}
                        delay={i * 400}
                        font={{
                          fontFamily: 'Inter, system-ui, sans-serif',
                          fontSize: '1.05rem',
                          lineHeight: 1.7,
                          letterSpacing: '0.01em',
                          textAlign: 'left',
                        }}
                      />
                    ))}
                  </>
                )}
                {tab === 'skills' && (
                  <ul className="skill-list">
                    {skills.map((skill) => (
                      <li key={skill} onMouseMove={onSkillMove}>
                        {skill}
                      </li>
                    ))}
                  </ul>
                )}
                {tab === 'stats' && (
                  <div className="stat-grid">
                    {stats.map((s) => (
                      <div className="stat" key={s.label}>
                        <p className="stat-value">
                          <StatCounter value={s.value} suffix={s.suffix} />
                        </p>
                        <p className="stat-label">{s.label}</p>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
