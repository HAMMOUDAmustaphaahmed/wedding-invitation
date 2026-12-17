import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Particles from './components/Particles.jsx'
import Card from './components/Card.jsx'

gsap.registerPlugin(useGSAP)

export default function App() {
  const particles = useRef(null)

  return (
    <>
      <Particles ref={particles} />
      <Card onBurst={(x, y) => particles.current?.burst(x, y)} />
    </>
  )
}
