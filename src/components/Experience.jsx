import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import TypewriterText from './TypewriterText'
import GlitterWrap from './GlitterWrap'
import { education, experience, honors } from '../data/content'

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function TiltCard({ children, className, ...rest }) {
  const prefersReducedMotion = useReducedMotion()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(py, [0, 1], [7, -7]), {
    stiffness: 140,
    damping: 18,
  })
  const rotateY = useSpring(useTransform(px, [0, 1], [-7, 7]), {
    stiffness: 140,
    damping: 18,
  })
  const spotX = useTransform(px, [0, 1], ['0%', '100%'])
  const spotY = useTransform(py, [0, 1], ['0%', '100%'])
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${spotX} ${spotY}, rgba(108, 92, 231, 0.35), transparent 70%)`

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - rect.left) / rect.width)
    py.set((e.clientY - rect.top) / rect.height)
  }

  const onLeave = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <motion.div
      className={className}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={prefersReducedMotion ? undefined : onMove}
      onMouseLeave={prefersReducedMotion ? undefined : onLeave}
      {...rest}
    >
      {children}
      <motion.div
        className="tilt-spotlight"
        style={{ background: spotlight }}
        aria-hidden="true"
      />
    </motion.div>
  )
}

export default function Experience() {
  const listRef = useRef(null)
  const itemRefs = useRef([])
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start end', 'end start'],
  })
  const fillScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveIndex(Number(entry.target.dataset.index))
          }
        })
      },
      { threshold: 0.4 }
    )
    itemRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience">
      <div className="experience-bg">
        <GlitterWrap
          particleCount={500}
          color1="#6c5ce7"
          color2="#3498db"
          color3="#a29bfe"
          speed={5}
          density={100}
          starSize={15}
          focalDepth={13}
          turbulence={0}
          brightness={80}
          glitterIntensity={3}
          trailAmount={100}
          reverse={false}
        />
      </div>
      <div className="experience-bg-overlay" />
      <div className="container">
        <motion.p
          className="section-eyebrow"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
        >
          Background
        </motion.p>
        <TypewriterText
          className="section-title"
          text="Experience"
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
        <motion.p
          className="section-sub"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Work, internships, and academic background that shaped how I build and
          support technology.
        </motion.p>

        <div className="experience-grid">
          <motion.div
            ref={listRef}
            className="experience-list"
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, margin: '-80px' }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          >
            <div className="timeline-track" aria-hidden="true">
              <motion.div className="timeline-fill" style={{ scaleY: fillScale }} />
            </div>
            {experience.map((job, i) => (
              <TiltCard
                key={job.role}
                className={`experience-item${activeIndex === i ? ' active' : ''}`}
                variants={item}
                data-index={i}
                ref={(el) => {
                  itemRefs.current[i] = el
                }}
              >
                <span className="timeline-dot" aria-hidden="true" />
                <span
                  className="experience-glow"
                  aria-hidden="true"
                  style={{
                    background: `radial-gradient(420px circle at 18% 0%, ${job.accent[0]}26, transparent 62%)`,
                  }}
                />
                <div className="experience-head">
                  <span
                    className="experience-type"
                    style={{
                      background: `linear-gradient(135deg, ${job.accent[0]}, ${job.accent[1]})`,
                    }}
                  >
                    {job.type}
                  </span>
                  {job.isRecent && (
                    <span className="experience-recent">● Most recent</span>
                  )}
                </div>
                <h3 className="experience-role">{job.role}</h3>
                <div className="experience-org-row">
                  {job.logo && (
                    <img className="experience-logo" src={job.logo} alt={`${job.org} logo`} />
                  )}
                  <p className="experience-org">{job.org}</p>
                </div>
                <span className="experience-period">{job.period}</span>
                <ul>
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                {job.images && (
                  <div className="experience-images">
                    {job.images.map((img, idx) => (
                      <img key={idx} className="experience-photo" src={img} alt={`${job.role} photo ${idx + 1}`} />
                    ))}
                  </div>
                )}
                {job.tags && (
                  <ul className="experience-tags" aria-label="Key skills">
                    {job.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                )}
              </TiltCard>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, margin: '-80px' }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          >
            <p className="rail-title">Education</p>
            {education.map((entry) => (
              <TiltCard
                className="education-card"
                key={entry.degree}
                variants={item}
              >
                {entry.image && (
                  <img className="education-image" src={entry.image} alt={entry.degree} />
                )}
                <h3 className="education-degree">{entry.degree}</h3>
                <div className="education-school-row">
                  {entry.logo && (
                    <img className="education-logo" src={entry.logo} alt={`${entry.school} logo`} />
                  )}
                  <p className="education-school">{entry.school}</p>
                </div>
                <span className="education-period">{entry.period}</span>
              </TiltCard>
            ))}
            <p className="rail-title" style={{ marginTop: 40 }}>
              Honors & Certifications
            </p>
            <TiltCard className="honors-card" variants={item}>
              <ul className="honors-list">
                {honors.map((honor) => (
                  <li key={honor}>{honor}</li>
                ))}
              </ul>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
