import { bigCorner, smallCorner, sprig } from '../florals.js'

// The artwork is static, generated markup from ../florals.js (no user input).
const Art = ({ art, className }) => (
  <svg
    className={className}
    viewBox={art.viewBox}
    aria-hidden="true"
    focusable="false"
    dangerouslySetInnerHTML={{ __html: art.markup }}
  />
)

/** Engraved flowers in the four corners of a section: light on top, full at the bottom. */
export default function Florals() {
  return (
    <div className="florals" aria-hidden="true">
      <Art art={smallCorner} className="florals__top florals__start" />
      <Art art={smallCorner} className="florals__top florals__end" />
      <Art art={bigCorner} className="florals__bottom florals__start" />
      <Art art={bigCorner} className="florals__bottom florals__end" />
    </div>
  )
}

/** A single small blossom between two leaves, used as a heading ornament. */
export const Sprig = ({ className = '' }) => <Art art={sprig} className={`sprig ${className}`} />
