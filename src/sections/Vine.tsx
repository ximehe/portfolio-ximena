import type { CSSProperties } from 'react'
import leaf from '../assets/scenes/hoja.webp'

/** Hojas a lo largo del tallo: posición en el dibujo de 300 × 200, giro y tamaño. */
const leaves = [
  [250, 15, 62, 0.8],
  [214, 16, 170, 0.9],
  [178, 17, 38, 1],
  [140, 21, 188, 1],
  [103, 21, 20, 1.1],
  [63, 14, 80, 1],
  [30, 21, 330, 1.1],
  [18, 56, 262, 1],
  [19, 84, 122, 0.95],
  [17, 114, 268, 0.9],
  [16, 142, 130, 0.8],
  [15, 168, 214, 0.75],
]

/** Enredadera que crece sobre la esquina de un cuadro, con la misma hoja que recorre la página. */
export default function Vine({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <span className={mirrored ? 'vine is-mirrored' : 'vine'} aria-hidden="true">
      <svg viewBox="0 0 300 200">
        <path pathLength={1} d="M282 8C240 22 210 12 178 17S110 24 78 17 22 12 19 48 24 92 17 116 22 148 14 170" />
      </svg>
      {leaves.map(([x, y, turn, size], index) => (
        <span
          key={index}
          className="vine-leaf"
          style={
            {
              left: `${x / 3}%`,
              top: `${y / 2}%`,
              backgroundImage: `url(${leaf})`,
              '--turn': `${turn}deg`,
              '--size': size,
              '--order': index,
            } as CSSProperties
          }
        />
      ))}
    </span>
  )
}
