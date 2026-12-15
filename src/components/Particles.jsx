import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { prefersReducedMotion } from '../motion.js'

const PETAL_COLORS = ['#f7a8b8', '#f48fa6', '#fbc4a4', '#f6d27a', '#fbd3dc']
const rand = (a, b) => a + Math.random() * (b - a)

/**
 * Full-screen canvas: slow falling petals + twinkling gold dust.
 * `ref.current.burst(x, y)` throws a spray of gold sparks from a point.
 */
const Particles = forwardRef(function Particles(_, ref) {
  const canvasRef = useRef(null)
  const bursts = useRef([])

  useImperativeHandle(ref, () => ({
    burst(x, y, count = 46) {
      if (prefersReducedMotion()) return
      for (let i = 0; i < count; i++) {
        const angle = rand(0, Math.PI * 2)
        const speed = rand(60, 340)
        bursts.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 80,
          r: rand(1, 3),
          life: 1,
          decay: rand(0.6, 1.3),
        })
      }
    },
  }))

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduced = prefersReducedMotion()
    let w = 0
    let h = 0
    let petals = []
    let dust = []
    let raf = 0
    let last = performance.now()

    const glow = document.createElement('canvas')
    glow.width = glow.height = 32
    const g = glow.getContext('2d')
    const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16)
    grad.addColorStop(0, 'rgba(255, 236, 190, 1)')
    grad.addColorStop(0.25, 'rgba(226, 185, 92, 0.9)')
    grad.addColorStop(1, 'rgba(226, 185, 92, 0)')
    g.fillStyle = grad
    g.fillRect(0, 0, 32, 32)

    const makePetal = (anywhere) => ({
      x: rand(0, w),
      y: anywhere ? rand(0, h) : rand(-60, -10),
      size: rand(7, 14),
      vy: rand(18, 42),
      drift: rand(-12, 12),
      sway: rand(12, 32),
      phase: rand(0, Math.PI * 2),
      rot: rand(0, Math.PI * 2),
      vr: rand(-0.9, 0.9),
      color: PETAL_COLORS[(Math.random() * PETAL_COLORS.length) | 0],
      alpha: rand(0.5, 0.85),
    })

    const makeDust = () => ({
      x: rand(0, w),
      y: rand(0, h),
      r: rand(0.8, 2.4),
      vy: rand(-8, -2),
      phase: rand(0, Math.PI * 2),
      speed: rand(0.6, 1.8),
    })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const area = (w * h) / 100000
      const petalCount = Math.round(Math.min(26, 8 + area * 1.6))
      const dustCount = Math.round(Math.min(46, 14 + area * 3))
      petals = Array.from({ length: petalCount }, () => makePetal(true))
      dust = Array.from({ length: dustCount }, makeDust)
      if (reduced) draw(0, 0)
    }

    const drawPetal = (p) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.scale(1, 0.62 + 0.38 * Math.sin(p.phase * 1.7))
      ctx.globalAlpha = p.alpha
      ctx.fillStyle = p.color
      ctx.beginPath()
      ctx.moveTo(0, -p.size)
      ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.6, p.size * 0.7, p.size * 0.7, 0, p.size)
      ctx.bezierCurveTo(-p.size * 0.7, p.size * 0.7, -p.size * 0.9, -p.size * 0.6, 0, -p.size)
      ctx.fill()
      ctx.restore()
    }

    function draw(dt, t) {
      ctx.clearRect(0, 0, w, h)

      for (const d of dust) {
        d.y += d.vy * dt
        if (d.y < -6) {
          d.y = h + 6
          d.x = rand(0, w)
        }
        const tw = 0.5 + 0.5 * Math.sin(t * d.speed + d.phase)
        const size = d.r * (2.4 + tw * 3.2)
        ctx.globalAlpha = 0.2 + tw * 0.7
        ctx.drawImage(glow, d.x - size, d.y - size, size * 2, size * 2)
      }

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i]
        p.phase += dt * 1.2
        p.y += p.vy * dt
        p.x += (p.drift + Math.sin(p.phase) * p.sway) * dt
        p.rot += p.vr * dt
        if (p.y > h + 20 || p.x < -40 || p.x > w + 40) petals[i] = makePetal(false)
        drawPetal(p)
      }

      const list = bursts.current
      for (let i = list.length - 1; i >= 0; i--) {
        const b = list[i]
        b.life -= b.decay * dt
        if (b.life <= 0) {
          list.splice(i, 1)
          continue
        }
        b.vy += 260 * dt
        b.vx *= 1 - 1.4 * dt
        b.x += b.vx * dt
        b.y += b.vy * dt
        ctx.globalAlpha = Math.max(b.life, 0)
        ctx.fillStyle = '#e2b95c'
        ctx.beginPath()
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    const loop = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      draw(dt, now / 1000)
      raf = requestAnimationFrame(loop)
    }

    const onVisibility = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reduced) {
        last = performance.now()
        raf = requestAnimationFrame(loop)
      }
    }

    resize()
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    if (!reduced) raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={canvasRef} className="particles" aria-hidden="true" />
})

export default Particles
