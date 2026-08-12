import { useEffect, useRef } from 'react'

const COLORS = ['#6c5ce7', '#a29bfe', '#8e7bff', '#f2f2f5']

export default function Cursor() {
  const dotRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    if (reduced || coarse) return

    const dot = dotRef.current
    const canvas = canvasRef.current
    if (!dot || !canvas) return

    const ctx = canvas.getContext('2d')
    let raf = 0

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let lastX = x
    let lastY = y
    let moving = false

    const particles = []
    const MAX_PARTICLES = 400

    const resize = () => {
      canvas.width = window.innerWidth * devicePixelRatio
      canvas.height = window.innerHeight * devicePixelRatio
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const spawnBurst = (px, py, count, speed) => {
      for (let i = 0; i < count; i++) {
        if (particles.length >= MAX_PARTICLES) particles.shift()
        const angle = Math.random() * Math.PI * 2
        const vel = speed * (0.3 + Math.random() * 0.7)
        particles.push({
          x: px,
          y: py,
          vx: Math.cos(angle) * vel,
          vy: Math.sin(angle) * vel,
          life: 1,
          decay: 0.02 + Math.random() * 0.025,
          size: 1 + Math.random() * 2.4,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        })
      }
    }

    const onMove = (e) => {
      x = e.clientX
      y = e.clientY
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
      moving = true
    }

    const loop = () => {
      if (moving) {
        spawnBurst(x, y, 2, 2.2)
        const dx = x - lastX
        const dy = y - lastY
        const dist = Math.hypot(dx, dy)
        if (dist > 14) {
          spawnBurst(x - dx * 0.5, y - dy * 0.5, 3, 3.4)
          spawnBurst(x - dx, y - dy, 2, 4.6)
        }
      }
      moving = false
      lastX = x
      lastY = y

      ctx.clearRect(0, 0, canvas.width / devicePixelRatio, canvas.height / devicePixelRatio)
      ctx.globalCompositeOperation = 'lighter'

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.vx *= 0.94
        p.vy *= 0.94
        p.vy += 0.02
        p.life -= p.decay
        if (p.life <= 0) {
          particles.splice(i, 1)
          continue
        }
        const radius = p.size * p.life * 2
        const alpha = p.life * 0.9
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius)
        grad.addColorStop(0, p.color)
        grad.addColorStop(0.4, p.color)
        grad.addColorStop(1, 'transparent')
        ctx.globalAlpha = alpha
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(loop)
    }

    const setVisible = (visible) => {
      const opacity = visible ? '1' : '0'
      dot.style.opacity = opacity
      canvas.style.opacity = opacity
    }

    document.body.classList.add('has-cursor')
    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', () => setVisible(false))
    document.addEventListener('mouseenter', () => setVisible(true))
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('mousemove', onMove)
      document.body.classList.remove('has-cursor')
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="cursor-trail-canvas" aria-hidden="true" />
      <span ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  )
}
