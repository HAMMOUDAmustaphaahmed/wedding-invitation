import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { invitation } from '../config.js'
import { prefersReducedMotion, useTilt } from '../motion.js'

// Flap outlines (rounded tip). The envelope is 300 × 200, the top flap 300 × 118.
const FLAP = 'M0,0 L300,0 L163,109 Q150,119 137,109 Z'
const FLAP_FLIPPED = 'M0,118 L300,118 L163,9 Q150,-1 137,9 Z'
const FLAP_LINER = 'M16,118 L284,118 L158,19 Q150,13 142,19 Z'
const BOTTOM_FLAP = 'M0,200 L139,103 Q150,95 161,103 L300,200 Z'
const HEART =
  'M50 65C50 65 33 54.500 33 43.500A8.800 8.800 0 0 1 50 40.200A8.800 8.800 0 0 1 67 43.500C67 54.500 50 65 50 65Z'

/** Gradients, paper grain and wax filters shared by every piece of the envelope. */
const Defs = () => (
  <svg className="envelope__defs" aria-hidden="true" focusable="false">
    <defs>
      {/* fine paper fibres, multiplied over the flat colours */}
      <filter id="paper-grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="7" />
        <feColorMatrix values="0 0 0 0 0.42  0 0 0 0 0.30  0 0 0 0 0.18  0.55 0 0 0 -0.17" />
      </filter>
      {/* soft cloudy mottling so large areas are not perfectly even */}
      <filter id="paper-mottle" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="2" seed="11" />
        <feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.36  0 0 0 0 0.2  0.4 0 0 0 -0.14" />
      </filter>
      <filter id="fold-shadow" x="-10%" y="-20%" width="120%" height="150%">
        <feDropShadow dx="0" dy="2.200" stdDeviation="2.600" floodColor="#3a1420" floodOpacity="0.3" />
      </filter>
      <filter id="fold-shadow-up" x="-10%" y="-30%" width="120%" height="150%">
        <feDropShadow dx="0" dy="-1.400" stdDeviation="2.200" floodColor="#3a1420" floodOpacity="0.2" />
      </filter>

      <linearGradient id="paper-left" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#f7ecd9" />
        <stop offset="1" stopColor="#ead8ba" />
      </linearGradient>
      <linearGradient id="paper-right" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stopColor="#f4e7d1" />
        <stop offset="1" stopColor="#e6d2b2" />
      </linearGradient>
      <linearGradient id="paper-bottom" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fbf3e5" />
        <stop offset="1" stopColor="#efdfc4" />
      </linearGradient>
      <linearGradient id="paper-flap" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f3e6cf" />
        <stop offset="0.12" stopColor="#fcf5e8" />
        <stop offset="1" stopColor="#f1e1c7" />
      </linearGradient>
      <linearGradient id="liner-shade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8a2f3d" />
        <stop offset="1" stopColor="#5a1522" />
      </linearGradient>
      <pattern id="liner-pattern" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="14" height="14" fill="url(#liner-shade)" />
        <circle cx="7" cy="7" r="1.100" fill="#d9b56a" opacity="0.75" />
        <path d="M0 0h14M0 0v14" stroke="#d9b56a" strokeWidth="0.350" opacity="0.35" />
      </pattern>

      {/* wax: an uneven poured edge, glossy top, pressed centre */}
      <filter id="wax-edge" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
        <feDisplacementMap in="SourceGraphic" scale="9" />
      </filter>
      <filter id="wax-blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3" />
      </filter>
      <radialGradient id="wax-body" cx="0.36" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#b9475b" />
        <stop offset="0.45" stopColor="#8a1c30" />
        <stop offset="1" stopColor="#4a0915" />
      </radialGradient>
      <radialGradient id="wax-press" cx="0.4" cy="0.35" r="0.75">
        <stop offset="0" stopColor="#9c2a3e" />
        <stop offset="1" stopColor="#6d1023" />
      </radialGradient>
    </defs>
  </svg>
)

const WaxSeal = () => (
  <svg className="seal__wax" viewBox="0 0 100 100" aria-hidden="true">
    <g filter="url(#wax-edge)">
      <circle cx="50" cy="50" r="42" fill="url(#wax-body)" />
    </g>
    {/* glossy highlight on the raised rim */}
    <ellipse cx="34" cy="27" rx="17" ry="8" fill="#fff" opacity="0.28" filter="url(#wax-blur)" transform="rotate(-28 34 27)" />
    {/* pressed disc: dark upper-left lip, light lower-right lip */}
    <circle cx="50" cy="50" r="30" fill="url(#wax-press)" />
    <circle cx="50" cy="50" r="30" fill="none" stroke="#2b040c" strokeOpacity="0.55" strokeWidth="1.600" transform="translate(-0.700 -0.700)" />
    <circle cx="50" cy="50" r="30" fill="none" stroke="#ffd9dd" strokeOpacity="0.28" strokeWidth="1.200" transform="translate(0.900 0.900)" />
    <circle cx="50" cy="50" r="25.500" fill="none" stroke="#3d0611" strokeOpacity="0.45" strokeWidth="0.700" strokeDasharray="0.800 2.600" />
    {/* embossed heart */}
    <path d={HEART} fill="#3d0611" opacity="0.6" transform="translate(-0.800 -0.800)" />
    <path d={HEART} fill="#ffd9dd" opacity="0.3" transform="translate(0.900 0.900)" />
    <path d={HEART} fill="#a3324a" />
  </svg>
)

/**
 * The sealed cover. Clicking the seal breaks it, swings the flap open in 3D,
 * lifts the letter out, then dissolves into the page.
 *  - onReveal: fired while the cover is fading, so the page can animate in under it
 *  - onDone:   fired once the cover is fully gone and can be unmounted
 */
export default function Envelope({ onReveal, onDone, onBurst }) {
  const { couple, cover } = invitation
  const root = useRef(null)
  const tiltRef = useRef(null)
  const opening = useRef(false)
  const floatTween = useRef(null)

  useTilt(tiltRef, { max: 7, area: 'window' })

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('.cover__intro > *', {
        y: 24,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
      })
      gsap.from('.envelope', {
        y: 60,
        opacity: 0,
        scale: 0.92,
        duration: 1.2,
        delay: 0.25,
        ease: 'power3.out',
      })
      gsap.to('.cover__hint', {
        opacity: 0.45,
        duration: 1.2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
      floatTween.current = gsap
        .timeline({ repeat: -1, yoyo: true, defaults: { duration: 2.6, ease: 'sine.inOut' } })
        .to('.envelope__float', { y: -10, rotation: 0.6 }, 0)
        // the ground shadow tightens as the envelope rises
        .to('.envelope__shadow', { scaleX: 0.92, opacity: 0.75 }, 0)
    },
    { scope: root },
  )

  const { contextSafe } = useGSAP({ scope: root })

  const open = contextSafe(() => {
    if (opening.current) return
    opening.current = true

    if (prefersReducedMotion()) {
      onReveal()
      gsap.to(root.current, { opacity: 0, duration: 0.4, onComplete: onDone })
      return
    }

    floatTween.current?.pause()
    const seal = root.current.querySelector('.seal')
    const rect = seal.getBoundingClientRect()

    gsap
      .timeline({ defaults: { ease: 'power2.inOut' } })
      .to('.seal', { scale: 1.18, duration: 0.16, ease: 'power2.out' })
      .add(() => onBurst(rect.left + rect.width / 2, rect.top + rect.height / 2))
      .to('.seal', { scale: 0, rotation: 30, opacity: 0, duration: 0.4, ease: 'back.in(2)' })
      .to('.cover__hint', { opacity: 0, duration: 0.3, overwrite: true }, '<')
      .to('.envelope__float', { y: 30, rotation: 0, duration: 0.9 }, '<')
      .to('.envelope__shadow', { scaleX: 1, opacity: 1, duration: 0.9 }, '<')
      .to(
        '.envelope__flap',
        { rotationX: 180, duration: 1, transformPerspective: 900 },
        '-=0.55',
      )
      // once the flap is past vertical it must sit behind the letter
      .set('.envelope__flap', { zIndex: 1 }, '-=0.5')
      .to('.envelope__letter', { yPercent: -64, duration: 1, ease: 'power3.out' }, '-=0.15')
      .to('.cover__intro', { y: -30, opacity: 0, duration: 0.6 }, '<')
      .add(onReveal, '+=0.1')
      .to('.envelope', { scale: 1.5, y: '34vh', opacity: 0, duration: 0.9, ease: 'power2.in' }, '<')
      .to(root.current, { opacity: 0, duration: 0.7, ease: 'power1.out' }, '-=0.5')
      .add(onDone)
  })

  return (
    <div className="cover" ref={root}>
      <Defs />

      <div className="cover__intro">
        <p className="eyebrow" lang="fr" dir="ltr">
          {cover.eyebrow}
        </p>
        <p className="cover__names">
          {couple.first} <span>{couple.and}</span> {couple.second}
        </p>
      </div>

      <div className="envelope" onClick={open}>
        <div className="envelope__float">
          <span className="envelope__shadow" aria-hidden="true" />

          <div className="envelope__body" ref={tiltRef}>
            {/* inside of the envelope, seen once the flap is open */}
            <div className="envelope__back" />

            <div className="envelope__letter">
              <div className="envelope__letter-inner">
                <span className="eyebrow">{cover.letter}</span>
                <span className="envelope__letter-names">
                  {couple.first} {couple.and} {couple.second}
                </span>
              </div>
            </div>

            {/* front pocket: two side flaps with the bottom flap folded over them */}
            <svg className="envelope__front" viewBox="0 0 300 200" aria-hidden="true">
              <clipPath id="front-clip">
                <rect width="300" height="200" rx="3" />
              </clipPath>
              <g clipPath="url(#front-clip)">
                <path d="M0,0 L150,112 L0,200 Z" fill="url(#paper-left)" />
                <path d="M300,0 L150,112 L300,200 Z" fill="url(#paper-right)" />
                <path d={BOTTOM_FLAP} fill="url(#paper-bottom)" filter="url(#fold-shadow-up)" />
                {/* light catching the cut edge of the bottom flap */}
                <path
                  d="M0,200 L139,103 Q150,95 161,103 L300,200"
                  fill="none"
                  stroke="#fff"
                  strokeOpacity="0.75"
                  strokeWidth="0.700"
                />
                <rect width="300" height="200" filter="url(#paper-mottle)" />
                <rect width="300" height="200" filter="url(#paper-grain)" />
                {/* paper thickness along the outer edge */}
                <rect x="0.400" y="0.400" width="299.200" height="199.200" rx="3" fill="none" stroke="#b79a6c" strokeOpacity="0.55" strokeWidth="0.800" />
              </g>
            </svg>

            <div className="envelope__flap">
              <svg
                className="envelope__flap-face envelope__flap-face--front"
                viewBox="0 0 300 118"
                aria-hidden="true"
              >
                <clipPath id="flap-clip">
                  <path d={FLAP} />
                </clipPath>
                <path d={FLAP} fill="url(#paper-flap)" filter="url(#fold-shadow)" />
                <g clipPath="url(#flap-clip)">
                  <rect width="300" height="118" filter="url(#paper-mottle)" />
                  <rect width="300" height="118" filter="url(#paper-grain)" />
                </g>
                <path
                  d="M0,0 L137,109 Q150,119 163,109 L300,0"
                  fill="none"
                  stroke="#b79a6c"
                  strokeOpacity="0.6"
                  strokeWidth="0.700"
                />
                <path
                  d="M2,0 L138,107.500 Q150,116.500 162,107.500 L298,0"
                  fill="none"
                  stroke="#fff"
                  strokeOpacity="0.7"
                  strokeWidth="0.700"
                />
              </svg>

              {/* inner side, drawn upside down: this face is itself flipped, so it reads correctly once open */}
              <svg
                className="envelope__flap-face envelope__flap-face--back"
                viewBox="0 0 300 118"
                aria-hidden="true"
              >
                <clipPath id="flap-back-clip">
                  <path d={FLAP_FLIPPED} />
                </clipPath>
                <path d={FLAP_FLIPPED} fill="#efdfc4" />
                <path d={FLAP_LINER} fill="url(#liner-pattern)" />
                <g clipPath="url(#flap-back-clip)">
                  <rect width="300" height="118" filter="url(#paper-grain)" />
                </g>
              </svg>
            </div>

            <button type="button" className="seal" aria-label={cover.openLabel} onClick={open}>
              <span className="seal__ring" aria-hidden="true" />
              <WaxSeal />
            </button>
          </div>
        </div>
      </div>

      <p className="cover__hint">{cover.hint}</p>
    </div>
  )
}
