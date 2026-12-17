import { invitation } from '../config.js'

const PinIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 21s-6.500-5.600-6.500-10.500a6.500 6.500 0 0 1 13 0C18.500 15.400 12 21 12 21z" />
    <circle cx="12" cy="10.500" r="2.300" />
  </svg>
)

/** One celebration, set as a column inside the card: what, when, where. */
export default function EventPanel({ event, onMap }) {
  const { dateLocale: locale, map } = invitation

  const d = new Date(event.date)
  const weekday = d.toLocaleDateString(locale, { weekday: 'long' })
  const day = String(d.getDate()).padStart(2, '0')
  const month = d.toLocaleDateString(locale, { month: 'long' })
  const year = d.getFullYear()

  return (
    <li className="event">
      <h2 className="event__title">{event.title}</h2>
      {event.line && <p className="event__line">{event.line}</p>}

      <time className="event__date" dateTime={event.date}>
        <span>{weekday}</span>
        <span className="event__day">{day}</span>
        <span>
          {month} <span className="num">{year}</span>
        </span>
      </time>

      <p className="event__time">{event.time}</p>
      <p className="event__place">
        {event.venueKind}{' '}
        <span className="latin" lang="fr" dir="ltr">
          {event.venueName}
        </span>
        <small>{event.address}</small>
      </p>

      {event.mapEmbed && (
        <button type="button" className="event__map" lang="fr" dir="ltr" onClick={() => onMap(event)}>
          <PinIcon />
          {map.open}
        </button>
      )}
    </li>
  )
}
