import { useRef } from 'react'
import { invitation } from '../config.js'
import { useTilt } from '../motion.js'
import { Sprig } from './Florals.jsx'

const icon = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

const ClockIcon = () => (
  <svg {...icon}>
    <circle cx="12" cy="12" r="8.500" />
    <path d="M12 7.500V12l3 2" />
  </svg>
)

const PinIcon = () => (
  <svg {...icon}>
    <path d="M12 21s-6.500-5.600-6.500-10.500a6.500 6.500 0 0 1 13 0C18.500 15.400 12 21 12 21z" />
    <circle cx="12" cy="10.500" r="2.300" />
  </svg>
)

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1)

export default function EventCard({ event, index }) {
  const { dateLocale: locale } = invitation
  const tiltRef = useRef(null)
  useTilt(tiltRef, { max: 6 })

  const d = new Date(event.date)
  const weekday = cap(d.toLocaleDateString(locale, { weekday: 'long' }))
  const day = d.toLocaleDateString(locale, { day: '2-digit' })
  const monthYear = cap(d.toLocaleDateString(locale, { month: 'long', year: 'numeric' }))
  const time = d.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })

  return (
    <li
      className="event"
      data-side={index % 2 === 0 ? 'left' : 'right'}
      data-tone={index % 2 === 0 ? 'light' : 'deep'}
    >
      <article className="event__card" ref={tiltRef}>
        <span className="event__glare" aria-hidden="true" />
        <span className="event__number" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>

        <header className="event__head" data-row>
          <Sprig />
          <p className="eyebrow" lang="fr" dir="ltr">
            {event.label}
          </p>
          <h2 className="event__title">{event.title}</h2>
          {event.line && <p className="event__line">{event.line}</p>}
        </header>

        <time className="event__date" dateTime={event.date} lang="fr" dir="ltr" data-row>
          <span className="event__weekday">{weekday}</span>
          <span className="event__day">{day}</span>
          <span className="event__month">{monthYear}</span>
        </time>

        <span className="event__rule" aria-hidden="true" data-row />

        <div className="event__details" lang="fr" dir="ltr">
          <p className="event__detail" data-row>
            <ClockIcon />
            <span>{time}</span>
          </p>
          <p className="event__detail" data-row>
            <PinIcon />
            <span>
              {event.venue}
              <small>{event.address}</small>
            </span>
          </p>
        </div>

        {event.mapEmbed && (
          <div className="event__map" data-row>
            <iframe
              src={event.mapEmbed}
              title={`Plan : ${event.venue}, ${event.address}`}
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        )}
      </article>
    </li>
  )
}
