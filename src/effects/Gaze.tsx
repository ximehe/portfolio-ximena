import { useEffect, useRef } from 'react'
import irisRight from '../assets/character/iris-der.webp'
import irisLeft from '../assets/character/iris-izq.webp'
import eyeRight from '../assets/character/ojo-der.webp'
import eyeLeft from '../assets/character/ojo-izq.webp'

const PULL = 90
const DRAG = 16
/** Cuánto se corre el iris, en % de su propio dibujo. En reposo (0, 0) mira como en la ilustración original. */
const CENTER_X = -6.2
const REACH_X = 6.6
const REACH_Y = 4.4

const eyes = [
  { side: 'left', iris: irisLeft, opening: eyeLeft },
  { side: 'right', iris: irisRight, opening: eyeRight },
]

/** Los ojos del personaje de la portada: siguen al mouse y vuelven a su lugar cuando se va. */
export default function Gaze() {
  const root = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const node = root.current!
    const irises = [...node.querySelectorAll('img')]
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    let goal = [0, 0]
    const spot = [0, 0]
    const speed = [0, 0]
    let frame = 0
    let last = 0

    function draw(now: number) {
      const step = Math.min((now - last) / 1000, 0.033)
      last = now
      let moving = false
      for (const axis of [0, 1]) {
        speed[axis] += ((goal[axis] - spot[axis]) * PULL - speed[axis] * DRAG) * step
        spot[axis] += speed[axis] * step
        if (Math.abs(goal[axis] - spot[axis]) > 0.02 || Math.abs(speed[axis]) > 0.05) moving = true
      }
      for (const iris of irises) iris.style.transform = `translate(${spot[0]}%, ${spot[1]}%)`
      frame = moving ? requestAnimationFrame(draw) : 0
    }

    function look(x: number, y: number) {
      goal = [x, y]
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(draw)
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || still.matches || scrollY > innerHeight) return
      const face = node.getBoundingClientRect()
      const x = event.clientX - (face.left + face.width / 2)
      const y = event.clientY - (face.top + face.height / 2)
      // Cerca de la cara mira de frente; lejos, hacia el costado, sin pasarse.
      const far = Math.hypot(x, y) + innerWidth * 0.14
      look(CENTER_X + (x / far) * REACH_X, (y / far) * REACH_Y)
    }
    const rest = () => look(0, 0)

    addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', rest)
    still.addEventListener('change', rest)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', rest)
      still.removeEventListener('change', rest)
    }
  }, [])

  return (
    <span ref={root} className="gaze" aria-hidden="true">
      {eyes.map(({ side, iris, opening }) => (
        <span key={side} className={`eye is-${side}`} style={{ maskImage: `url(${opening})` }}>
          <img src={iris} alt="" />
        </span>
      ))}
    </span>
  )
}
