import { useEffect, useRef } from 'react'
import { invitation } from '../config.js'

const searchLink = (event) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.mapQuery)}`

/** The map of one venue, opened over the card. `event` is null while closed. */
export default function MapDialog({ event, onClose }) {
  const { map } = invitation
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (event && !dialog.open) dialog.showModal()
    if (!event && dialog.open) dialog.close()
  }, [event])

  return (
    <dialog
      ref={ref}
      className="map"
      aria-labelledby="map-title"
      onClose={onClose}
      // a click on the backdrop lands on the dialog element itself
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {event && (
        <div className="map__sheet">
          <header className="map__head">
            <h2 id="map-title">
              {event.venueKind}{' '}
              <span className="latin" lang="fr" dir="ltr">
                {event.venueName}
              </span>
            </h2>
            <p>{event.address}</p>
          </header>
          <iframe
            className="map__frame"
            src={event.mapEmbed}
            title={`${map.title}: ${event.venueKind} ${event.venueName}، ${event.address}`}
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
          <footer className="map__actions">
            <a href={event.mapLink ?? searchLink(event)} target="_blank" rel="noopener noreferrer">
              {map.external}
            </a>
            <button type="button" onClick={onClose}>
              {map.close}
            </button>
          </footer>
        </div>
      )}
    </dialog>
  )
}
