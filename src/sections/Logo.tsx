import { logos } from '../data/logos'

export default function Logo({ name }: { name: string }) {
  const logo = logos[name]
  if (!logo) return null
  const { viewBox, color, path, under, outline } = logo
  return (
    <svg className="logo" viewBox={viewBox} aria-hidden="true">
      {under && <path d={under.path} fill={under.color} />}
      <path
        d={path}
        {...(outline
          ? { fill: 'none', stroke: color, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }
          : { fill: color })}
      />
    </svg>
  )
}
