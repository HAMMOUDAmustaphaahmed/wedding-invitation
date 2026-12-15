import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { invitation } from './config.js'
import { prefersReducedMotion } from './motion.js'
import Particles from './components/Particles.jsx'
import Envelope from './components/Envelope.jsx'
import EventCard from './components/EventCard.jsx'
import Florals from './components/Florals.jsx'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// browser chrome colour, matched to the top of each screen
const THEME = { sealed: '#f8f0de', open: '#f8f0de' }

export default function App() {
  const { couple, hero, events, footer } = invitation
  const [opened, setOpened] = useState(false)
  const [coverGone, setCoverGone] = useState(false)
  const particles = useRef(null)
  const page = useRef(null)

  // The page cannot be scrolled while the envelope is still sealed.
  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', !coverGone)
    if (coverGone) ScrollTrigger.refresh()
  }, [coverGone])

  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', opened ? THEME.open : THEME.sealed)
  }, [opened])

  // Scroll-driven animations (created once, top to bottom).
  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      gsap.to('.hero__inner', {
        yPercent: -18,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.hero .florals__bottom', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
      })

      gsap.utils.toArray('.event').forEach((el) => {
        const fromLeft = el.dataset.side === 'left'
        gsap
          .timeline({
            defaults: { ease: 'power3.out' },
            scrollTrigger: { trigger: el, start: 'top 82%' },
          })
          .from(el, {
            opacity: 0,
            y: 90,
            rotationX: -28,
            rotationY: fromLeft ? 22 : -22,
            transformPerspective: 1200,
            transformOrigin: '50% 100%',
            duration: 1.3,
          })
          .from(el.querySelectorAll('[data-row]'), { y: 22, opacity: 0, duration: 0.7, stagger: 0.09 }, '-=0.8')
          .from(el.querySelector('.event__number'), { scale: 0.6, opacity: 0, duration: 1 }, '<')

        // gentle depth drift while the card crosses the screen
        gsap.to(el.querySelector('.event__number'), {
          yPercent: -30,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 },
        })
      })

      gsap.from('.footer > *', {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.footer', start: 'top 88%' },
      })

      document.fonts?.ready.then(() => ScrollTrigger.refresh())
    },
    { scope: page },
  )

  // Hero entrance, played as the envelope dissolves.
  useGSAP(
    () => {
      if (!opened) return
      if (prefersReducedMotion()) {
        gsap.set('[data-in]', { opacity: 1 })
        return
      }
      gsap.fromTo(
        '[data-in]',
        { opacity: 0, y: 36, rotationX: -35, transformPerspective: 900 },
        { opacity: 1, y: 0, rotationX: 0, duration: 1.2, stagger: 0.13, ease: 'power3.out', delay: 0.15 },
      )
    },
    { scope: page, dependencies: [opened] },
  )

  return (
    <>
      <Particles ref={particles} />

      {!coverGone && (
        <Envelope
          onReveal={() => setOpened(true)}
          onDone={() => setCoverGone(true)}
          onBurst={(x, y) => particles.current?.burst(x, y)}
        />
      )}

      <main className="page" ref={page} inert={!opened ? '' : undefined}>
        <section className="hero">
          <Florals />
          <div className="hero__inner">
            <p className="hero__eyebrow" aria-label={hero.eyebrowLabel} data-in>
              {hero.eyebrow}
            </p>
            <h1 className="hero__names">
              <span data-in>{couple.first}</span>
              <span className="hero__amp" data-in>
                {couple.and}
              </span>
              <span data-in>{couple.second}</span>
            </h1>
            <span className="rule" aria-hidden="true" data-in />
            <p className="hero__message" data-in>
              {hero.message}
            </p>
            <span className="hero__scroll" aria-hidden="true" data-in>
              <span className="hero__scroll-line" />
            </span>
          </div>
        </section>

        <section className="events" id="celebrations">
          <ol className="events__list">
            {events.map((event, i) => (
              <EventCard key={event.title} event={event} index={i} />
            ))}
          </ol>
        </section>

        <footer className="footer">
          <span className="footer__ornament" aria-hidden="true" />
          <p className="footer__message">{footer.message}</p>
          <p className="footer__names">
            {couple.first} {couple.and} {couple.second}
          </p>
        </footer>
      </main>
    </>
  )
}
