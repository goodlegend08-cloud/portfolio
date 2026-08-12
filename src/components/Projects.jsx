import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import TypewriterText from './TypewriterText'
import { projects, site } from '../data/content'
import ParallaxBackground from './ParallaxBackground'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 },
  },
}

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function ProjectCover({ project }) {
  const ref = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1.32])
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])

  return (
    <div
      ref={ref}
      className="project-cover"
      style={{
        background: `linear-gradient(135deg, ${project.accent[0]}, ${project.accent[1]})`,
      }}
    >
      {project.image ? (
        <motion.img
          src={project.image}
          alt={project.title}
          style={prefersReducedMotion ? {} : { scale, y }}
        />
      ) : (
        <motion.span
          className="project-cover-badge"
          style={prefersReducedMotion ? {} : { scale }}
        >
          {project.title.slice(0, 2).toUpperCase()}
        </motion.span>
      )}
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <motion.article className="project-card" variants={item}>
      <div className="project-card-inner">
        <ProjectCover project={project} />
        <div className="project-hover-overlay">
          <div className="project-hover-actions">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="project-action-btn project-action-demo"
                aria-label={`${project.title} live demo`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
                Demo
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project-action-btn project-action-code"
                aria-label={`${project.title} source code`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6"></polyline>
                  <polyline points="8 6 2 12 8 18"></polyline>
                </svg>
                Code
              </a>
            )}
            {project.docs && (
              <a
                href={project.docs}
                target="_blank"
                rel="noreferrer"
                className="project-action-btn project-action-docs"
                aria-label={`${project.title} documentation`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10 9 9 9 8 9"></polyline>
                </svg>
                Docs
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="project-info">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>
        <ul className="project-tech">
          {project.tech.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects">
      <ParallaxBackground src={site.decorImage} />
      <div className="container">
        <motion.p
          className="section-eyebrow"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
        >
          Selected work
        </motion.p>
        <TypewriterText
          className="section-title"
          text="Projects"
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
          A few things I've built recently. Hover to preview.
        </motion.p>
        <motion.p
          className="section-note"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Note: Some projects are currently under active development or require re-hosting due to expired hosting. Live demos may be temporarily unavailable.
        </motion.p>

        <motion.div
          className="projects-grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, margin: '-80px' }}
        >
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
