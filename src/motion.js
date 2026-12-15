import { useEffect } from 'react'
import gsap from 'gsap'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Pointer-driven 3D tilt. `area` is the element whose surface is tracked
 * (defaults to the tilted element itself); pass `window` to follow the page.
 * Also exposes --mx / --my (0-100%) on the element for a glare highlight.
 */
export function useTilt(ref, { max = 8, area } = {}) {
  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const source = area === 'window' ? window : el
    gsap.set(el, { transformPerspective: 1100 })
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3.out' })
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3.out' })

    const onMove = (e) => {
      const r =
        source === window
          ? { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight }
          : el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      ry((px - 0.5) * 2 * max)
      rx(-(py - 0.5) * 2 * max)
      el.style.setProperty('--mx', `${px * 100}%`)
      el.style.setProperty('--my', `${py * 100}%`)
    }
    const onLeave = () => {
      rx(0)
      ry(0)
    }

    source.addEventListener('pointermove', onMove)
    if (source !== window) source.addEventListener('pointerleave', onLeave)
    return () => {
      source.removeEventListener('pointermove', onMove)
      if (source !== window) source.removeEventListener('pointerleave', onLeave)
      gsap.killTweensOf(el, 'rotationX,rotationY')
    }
  }, [ref, max, area])
}
