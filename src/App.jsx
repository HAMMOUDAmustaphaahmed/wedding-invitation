import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Particles from './components/Particles.jsx'
import Card from './components/Card.jsx'
import MapDialog from './components/MapDialog.jsx'

gsap.registerPlugin(useGSAP)

export default function App() {
  const particles = useRef(null)
  // the event whose map is on screen, if any
  const [mapEvent, setMapEvent] = useState(null)

  return (
    <>
      <Particles ref={particles} />
      <Card onBurst={(x, y) => particles.current?.burst(x, y)} onMap={setMapEvent} />
      <MapDialog event={mapEvent} onClose={() => setMapEvent(null)} />
    </>
  )
}
