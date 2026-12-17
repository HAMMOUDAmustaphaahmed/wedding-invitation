import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { invitation } from '../config.js'
import { prefersReducedMotion } from '../motion.js'
import motifTop from '../assets/motif-tr.webp'
import motifBottom from '../assets/motif-bl.webp'
import phraseArt from '../assets/phrase.webp'
import EventPanel from './EventPanel.jsx'

/** The embroidery of the printed card: top-right and bottom-left corners. */
const Motif = ({ corner }) => (
  <img
    className={`motif motif--${corner}`}
    src={corner === 'tr' ? motifTop : motifBottom}
    alt=""
    width={corner === 'tr' ? 382 : 365}
    height={corner === 'tr' ? 425 : 423}
  />
)
const Rule = () => <span className="rule" aria-hidden="true" />
const Phrase = ({ text }) => <img className="phrase" src={phraseArt} alt={text} width="522" height="110" />

// Folded, the card stands on the table like a tent: each sheet leans this far from the fold.
const TENT = 21
// How the standing card is turned toward the guest, in degrees.
// (seen a little from above, its left side nearer)
const REST = { rotationX: -10, rotationY: 24, rotationZ: 0 }
const FLAT = { rotationX: 0, rotationY: 0, rotationZ: 0 }
// Adding ?open to the address shows the card already unfolded.
const startsOpen = () => new URLSearchParams(window.location.search).has('open')

/**
 * The invitation as a card folded along its top edge.
 * Closed, it stands as a tent and only the cover shows. Opening lays it flat and
 * lifts the cover over the fold: its back becomes the upper half of the inside.
 *  - onBurst(x, y): gold dust thrown as the cover leaves the card
 *  - onMap(event):  a guest asked for the map of an event
 */
export default function Card({ onBurst, onMap }) {
  const { couple, cover, hero, events, phrase } = invitation
  const names = `${couple.first} ${couple.and} ${couple.second}`

  // closed → moving → open → moving → closed
  const [phase, setPhase] = useState(() => (startsOpen() ? 'open' : 'closed'))
  const phaseRef = useRef(phase)
  phaseRef.current = phase

  const stage = useRef(null)
  const spread = useRef(null)
  const card = useRef(null)
  const leaf = useRef(null)
  const lower = useRef(null)
  const ground = useRef(null)
  const coverRef = useRef(null)
  const inside = useRef(null)
  const hint = useRef(null)
  const tilt = useRef(null)

  // The page cannot be scrolled until the card lies open.
  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', phase !== 'open')
  }, [phase])

  // Keyboard and screen-reader focus follows the card: inside once it has opened,
  // back on the cover once it has been folded again.
  const moved = useRef(false)
  useEffect(() => {
    if (phase === 'moving') moved.current = true
    else if (moved.current) (phase === 'open' ? inside : coverRef).current.focus({ preventScroll: true })
  }, [phase])

  /** Where the folded card sits: centred in the window, shrunk if the window is small. */
  const closedPlace = () => {
    const { offsetHeight: height, offsetWidth: width } = card.current
    const top = stage.current.getBoundingClientRect().top + window.scrollY
    const centre = top + spread.current.offsetTop + card.current.offsetTop + height / 2
    return {
      y: window.innerHeight / 2 - centre,
      // the cover leans out toward the guest, which carries it to the right once the card is turned
      x: -height * 0.03,
      // turned, the tent is as wide as its cover seen at an angle plus the spread of its two feet
      scale: Math.min(0.82, (window.innerHeight - 150) / height, (window.innerWidth * 0.8) / (0.91 * width + 0.29 * height)),
    }
  }

  const { contextSafe } = useGSAP(
    () => {
      // the lower sheet always stays a hair behind the cover: two sheets in one plane show through
      if (phaseRef.current === 'open') {
        gsap.set(leaf.current, { rotationX: 180 })
        gsap.set(lower.current, { rotationX: 0, z: -1 })
        gsap.set(['.shade', ground.current], { opacity: 0 })
        return
      }

      gsap.set(spread.current, closedPlace())
      gsap.set(card.current, REST)
      gsap.set(leaf.current, { rotationX: TENT })
      gsap.set(lower.current, { rotationX: -TENT, z: -1 })
      if (prefersReducedMotion()) return

      // the card is set down on the table, turning into place
      gsap.from(spread.current, { opacity: 0, duration: 0.8, ease: 'power2.out' })
      gsap.from(card.current, { rotationY: -38, rotationX: -30, y: -70, duration: 1.6, ease: 'power3.out' })
      gsap.from(ground.current, { opacity: 0, duration: 1.6, ease: 'power3.out' })

      // the cover stirs a few times, then rests
      hint.current = gsap
        .timeline({ repeat: 3, repeatDelay: 2.6, delay: 2.2 })
        .to(leaf.current, { rotationX: TENT + 9, duration: 0.7, ease: 'power2.out' })
        .to(leaf.current, { rotationX: TENT, duration: 0.9, ease: 'bounce.out' })
    },
    { scope: stage },
  )

  // Keep the folded card centred when the window or the fonts change its size.
  useEffect(() => {
    const place = () => phaseRef.current === 'closed' && gsap.set(spread.current, closedPlace())
    const observer = new ResizeObserver(place)
    observer.observe(card.current)
    window.addEventListener('resize', place)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', place)
    }
  }, [])

  // With a mouse, the standing card turns toward the pointer and its cover lifts on hover.
  useEffect(() => {
    if (prefersReducedMotion()) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const options = { duration: 0.8, ease: 'power3.out' }
    const rx = gsap.quickTo(card.current, 'rotationX', options)
    const ry = gsap.quickTo(card.current, 'rotationY', options)
    tilt.current = { rx, ry }

    const onMove = (e) => {
      if (phaseRef.current !== 'closed') return
      ry(REST.rotationY + (e.clientX / window.innerWidth - 0.5) * 16)
      rx(REST.rotationX - (e.clientY / window.innerHeight - 0.5) * 10)
    }
    const lift = (to) => () => {
      if (phaseRef.current !== 'closed') return
      hint.current?.kill()
      gsap.to(leaf.current, { rotationX: to, duration: 0.5, ease: 'power2.out', overwrite: true })
    }
    const up = lift(TENT + 10)
    const down = lift(TENT)
    const button = coverRef.current

    window.addEventListener('pointermove', onMove)
    button.addEventListener('pointerenter', up)
    button.addEventListener('pointerleave', down)
    return () => {
      window.removeEventListener('pointermove', onMove)
      button.removeEventListener('pointerenter', up)
      button.removeEventListener('pointerleave', down)
      tilt.current = null
    }
  }, [])

  const open = contextSafe(() => {
    if (phaseRef.current !== 'closed') return
    setPhase('moving')
    hint.current?.kill()
    const done = () => setPhase('open')

    if (prefersReducedMotion()) {
      gsap
        .timeline({ onComplete: done })
        .to(spread.current, { opacity: 0, duration: 0.2 })
        .set(card.current, FLAT)
        .set(leaf.current, { rotationX: 180 })
        .set(lower.current, { rotationX: 0 })
        .set(spread.current, { x: 0, y: 0, scale: 1 })
        .set(['.shade', ground.current], { opacity: 0 })
        .to(spread.current, { opacity: 1, duration: 0.3 })
      return
    }

    const edge = coverRef.current.getBoundingClientRect()
    onBurst(edge.left + edge.width / 2, edge.bottom)
    tilt.current?.rx(0)
    tilt.current?.ry(0)

    gsap
      .timeline({ defaults: { ease: 'power3.inOut', overwrite: 'auto' }, onComplete: done })
      // the tent turns to face the guest and its back sheet lies down on the table
      .to(card.current, { ...FLAT, duration: 1, ease: 'power2.inOut' }, 0)
      .to(lower.current, { rotationX: 0, duration: 1 }, 0)
      .to(ground.current, { opacity: 0, duration: 0.5, ease: 'power1.out' }, 0)
      // the cover swings up and over the fold
      .to(leaf.current, { rotationX: 180, duration: 1.9 }, 0.1)
      // the whole sheet settles as it unfolds, so the open card is where the page begins
      .to(spread.current, { x: 0, y: 0, scale: 1, duration: 1.9 }, 0.1)
      // light: the cover darkens as it turns away, its back brightens as it lands
      .to('.shade--cover', { opacity: 0.5, duration: 0.9, ease: 'power1.in' }, 0.1)
      .fromTo('.shade--upper', { opacity: 0.55 }, { opacity: 0, duration: 0.95, ease: 'power1.out' }, 1.05)
      .to('.shade--lower', { opacity: 0, duration: 1.1, ease: 'power1.out' }, 0.1)
      // the words arrive one after the other
      .fromTo(
        '.panel--upper > :is(.names, .message, .rule)',
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.14 },
        1.25,
      )
      .fromTo(
        '.event > *, .panel--lower > .phrase',
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out', stagger: 0.05 },
        0.75,
      )
  })

  const close = contextSafe(() => {
    if (phaseRef.current !== 'open') return
    setPhase('moving')
    const done = () => setPhase('closed')
    const place = closedPlace()

    if (prefersReducedMotion()) {
      window.scrollTo(0, 0)
      gsap
        .timeline({ onComplete: done })
        .to(spread.current, { opacity: 0, duration: 0.2 })
        .set(card.current, REST)
        .set(leaf.current, { rotationX: TENT })
        .set(lower.current, { rotationX: -TENT })
        .set(spread.current, place)
        .set(['.shade--lower', ground.current], { opacity: 1 })
        .to(spread.current, { opacity: 1, duration: 0.3 })
      return
    }

    const scroll = { y: window.scrollY }
    gsap
      .timeline({ defaults: { ease: 'power3.inOut', overwrite: 'auto' }, onComplete: done })
      .to(scroll, { y: 0, duration: 0.4, ease: 'power2.out', onUpdate: () => window.scrollTo(0, scroll.y) })
      .to(leaf.current, { rotationX: TENT, duration: 1.5 })
      .to(spread.current, { ...place, duration: 1.5 }, '<')
      .to('.shade--upper', { opacity: 0.55, duration: 0.7, ease: 'power1.in' }, '<')
      .fromTo('.shade--cover', { opacity: 0.5 }, { opacity: 0, duration: 0.7, ease: 'power1.out' }, '>')
      .to('.shade--lower', { opacity: 1, duration: 0.9 }, '<')
      // the card stands up again
      .to(lower.current, { rotationX: -TENT, duration: 0.9 }, '<')
      .to(card.current, { ...REST, duration: 1, ease: 'power2.inOut' }, '<')
      .to(ground.current, { opacity: 1, duration: 0.7, ease: 'power1.in' }, '<0.3')
  })

  const isOpen = phase === 'open'
  const shut = isOpen ? undefined : ''

  return (
    <main className="stage" ref={stage} data-phase={phase}>
      <div className="spread" ref={spread}>
        <div className="card" ref={card}>
          {/* the tent's shadow on the table */}
          <span className="ground" ref={ground} aria-hidden="true" />

          {/* lower half of the inside: the two celebrations */}
          <section className="panel panel--lower" ref={lower} inert={shut}>
            <Motif corner="bl" />
            <ol className="events">
              {events.map((event) => (
                <EventPanel key={event.title} event={event} onMap={onMap} />
              ))}
            </ol>
            <Phrase text={phrase} />
            <span className="shade shade--lower" aria-hidden="true" />
          </section>

          {/* the leaf that turns over the fold: cover on one side, upper half on the other */}
          <div className="leaf" ref={leaf}>
            <section className="leaf__face panel panel--upper" ref={inside} tabIndex={-1} inert={shut}>
              <Motif corner="tr" />
              <h1 className="names">{names}</h1>
              <p className="message">{hero.message}</p>
              <Rule />
              <span className="shade shade--upper" aria-hidden="true" />
            </section>

            <button
              type="button"
              className="leaf__face cover"
              ref={coverRef}
              onClick={open}
              aria-label={`${cover.letter}: ${names}. ${cover.openLabel}`}
              inert={phase === 'closed' ? undefined : ''}
            >
              <Motif corner="tr" />
              <Motif corner="bl" />
              <Rule />
              <span className="cover__names">{names}</span>
              <Rule />
              <Phrase text={phrase} />
              <span className="shade shade--cover" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <p className="tap-hint" aria-hidden="true">
        {cover.openLabel}
      </p>

      <button type="button" className="fold-back" onClick={close} inert={shut}>
        {cover.closeLabel}
      </button>
    </main>
  )
}
