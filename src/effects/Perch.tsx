import type { CSSProperties } from 'react'

type Point = [x: number, y: number]

/** Un lugar donde se posa la hoja, en % del dibujo que lo contiene. `floating` la deja en el aire. */
export default function Perch({
  wide,
  tall = wide,
  tilt = 0,
  floating = false,
  last = false,
}: {
  wide: Point
  tall?: Point
  tilt?: number
  floating?: boolean
  last?: boolean
}) {
  const place = {
    '--px': `${wide[0]}%`,
    '--py': `${wide[1]}%`,
    '--tx': `${tall[0]}%`,
    '--ty': `${tall[1]}%`,
  } as CSSProperties
  return <span className="perch" style={place} data-tilt={tilt} data-floating={floating} data-last={last} aria-hidden="true" />
}
