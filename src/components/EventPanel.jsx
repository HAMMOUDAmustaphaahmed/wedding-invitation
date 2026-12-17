import { invitation } from '../config.js'

/** One celebration, set as a column inside the card: what, when, where. */
export default function EventPanel({ event }) {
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
        <div className="event__map">
          <iframe
            src={event.mapEmbed}
            title={`${map.title}: ${event.venueKind} ${event.venueName}، ${event.address}`}
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.mapQuery)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {map.external}
          </a>
        </div>
      )}
    </li>
  )
}
