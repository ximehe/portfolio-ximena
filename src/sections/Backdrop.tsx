import { useNight } from '../data/night'

const files = import.meta.glob<string>(
  ['../assets/scenes/*.{avif,webp}', '!../assets/scenes/*-fondo.webp', '!../assets/scenes/escritorio*', '!../assets/scenes/hoja.webp'],
  { eager: true, query: '?url', import: 'default' },
)

/** `long` es una pintura vertical más larga, para celulares. */
type Shape = 'wide' | 'tall' | 'long'
const shapes = {
  wide: { suffix: '', width: 2000, height: 1125 },
  tall: { suffix: '-vertical', width: 1125, height: 2000 },
  long: { suffix: '-largo', width: 1125, height: 2984 },
}

/**
 * La pintura de una escena, de día o de noche y en la forma que pida la pantalla.
 * AVIF pesa bastante menos; WebP queda para los navegadores que no lo conocen.
 */
export default function Backdrop({
  scene,
  className,
  media = { tall: '(max-aspect-ratio: 1/1)' },
  first = false,
}: {
  scene: string
  className: string
  media?: Partial<Record<Shape, string>>
  first?: boolean
}) {
  const night = useNight()
  const file = (shape: Shape, type: string) =>
    files[`../assets/scenes/${scene}${shapes[shape].suffix}${night ? '-noche' : ''}.${type}`]
  const size = ({ width, height }: { width: number; height: number }) => ({ width, height })

  return (
    <picture>
      {(Object.entries(media) as [Shape, string][]).flatMap(([shape, query]) =>
        ['avif', 'webp'].map((type) => (
          <source key={shape + type} media={query} type={`image/${type}`} srcSet={file(shape, type)} {...size(shapes[shape])} />
        )),
      )}
      <source type="image/avif" srcSet={file('wide', 'avif')} {...size(shapes.wide)} />
      <img
        className={className}
        {...size(shapes.wide)}
        alt=""
        {...(first ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
        src={file('wide', 'webp')}
      />
    </picture>
  )
}
