import { useEffect, useRef, useState } from 'react'
import character from '../assets/character/ximena-presentando.webp'
import wallNightTall from '../assets/scenes/galeria-vertical-noche.webp'
import wallTall from '../assets/scenes/galeria-vertical.webp'
import wallNight from '../assets/scenes/galeria-noche.webp'
import wall from '../assets/scenes/galeria.webp'
import { type Text, useLang } from '../data/lang'
import { useNight } from '../data/night'
import { type Project, type ProjectKind, projects } from '../data/projects'
import { projectsWith } from '../data/skills'
import Perch from '../effects/Perch'
import Wind from '../effects/Wind'
import { wallPlants } from '../effects/plants'
import Vine from './Vine'
import './projects.css'

const kindLabels: Record<ProjectKind, Text> = {
  client: ['Cliente real', 'Real client'],
  brand: ['Mi marca', 'My brand'],
  personal: ['Personal', 'Personal'],
  academic: ['Académico', 'Academic'],
}

function Picture({ project }: { project: Project }) {
  if (!project.image) return <span className="picture-title">{project.title}</span>
  return <img src={project.image} alt="" loading="lazy" className={project.logo ? 'is-logo' : undefined} />
}

export default function Projects({ tool, onClear }: { tool: string; onClear: () => void }) {
  const { t, nameOf } = useLang()
  const night = useNight()
  const dialog = useRef<HTMLDialogElement>(null)
  const gallery = useRef<HTMLUListElement>(null)
  const [current, setCurrent] = useState(projects[0])
  const lit = tool ? projectsWith(tool) : projects

  // Cada cuadro se cuelga la primera vez que entra en pantalla.
  useEffect(() => {
    const list = gallery.current!
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, order) => {
            ;(target as HTMLElement).style.setProperty('--wait', `${order * 0.16}s`)
            target.classList.add('is-hung')
            observer.unobserve(target)
          })
      },
      { threshold: 0.3 },
    )
    list.classList.add('is-live')
    for (const item of list.children) observer.observe(item)
    return () => observer.disconnect()
  }, [])

  function kindOf({ kind, team }: Project) {
    const label = t(...kindLabels[kind])
    return team ? `${label}, ${t('en equipo', 'team project')}` : label
  }

  function open(project: Project) {
    setCurrent(project)
    dialog.current?.showModal()
  }

  return (
    <section id="proyectos" className="projects" aria-labelledby="projects-title">
      <div className="projects-head">
        <h2 id="projects-title">{t('Mis proyectos', 'My projects')}</h2>
        <p>
          {t(
            'Trabajos para clientes, ideas propias y proyectos de la facultad. Tocá un cuadro para ver los detalles.',
            'Client work, my own ideas and university projects. Tap a frame to see the details.',
          )}
        </p>
        {tool && (
          <p className="projects-tool">
            <span>
              {t('Iluminados: los hechos con', 'Lit up: the ones made with')} <strong>{nameOf(tool)}</strong>.
            </span>
            <button type="button" onClick={onClear}>
              {t('Ver todos', 'See all')}
            </button>
          </p>
        )}
      </div>

      <ul ref={gallery} className="gallery">
        {projects.map((project, index) => (
          <li key={project.slug} data-lit={lit.includes(project)}>
            <button type="button" className="frame" data-kind={project.kind} onClick={() => open(project)} aria-haspopup="dialog">
              <span className="picture">
                <svg className="cord" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 20L50 0L100 20" />
                </svg>
                <span className="mat">
                  <span className="glass">
                    <Picture project={project} />
                  </span>
                </span>
                {index === 0 && <Vine />}
                {index === 4 && <Vine mirrored />}
                {index === 1 && <Perch wide={[90, 0]} tilt={70} />}
              </span>
              <span className="plaque">
                <strong>{nameOf(project.title)}</strong>
                <span>{kindOf(project)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="projects-stage">
        <picture>
          <source media="(max-aspect-ratio: 1/1)" srcSet={night ? wallNightTall : wallTall} width={1125} height={2000} />
          <img className="projects-bg" src={night ? wallNight : wall} width={2000} height={1125} alt="" loading="lazy" />
        </picture>
        <Wind painting={wallPlants} className="projects-bg" />
        <span className="projects-shadow" />
        <img
          className="projects-character"
          src={character}
          width={669}
          height={1089}
          alt={t(
            'Ilustración de Ximena presentando los cuadros de la pared',
            'Illustration of Ximena presenting the frames on the wall',
          )}
          loading="lazy"
        />
        <Perch wide={[88.5, 62.6]} tall={[88, 65.8]} tilt={80} />
      </div>

      <dialog
        ref={dialog}
        className="sheet"
        data-kind={current.kind}
        aria-labelledby="sheet-title"
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      >
        <div className="sheet-body">
          <div className="sheet-picture">
            <Picture project={current} />
          </div>
          <div className="sheet-text">
            <p className="sheet-kind">{kindOf(current)}</p>
            <h3 id="sheet-title">{nameOf(current.title)}</h3>
            <p>{t(...current.description)}</p>
            <p className="sheet-tech">
              <strong>{t('Hecho con', 'Made with')}</strong> {current.technologies.map(nameOf).join(', ')}
            </p>
            <div className="sheet-links">
              {current.demo && (
                <a className="is-main" href={current.demo} target="_blank" rel="noopener noreferrer">
                  {t('Ver el sitio', 'Visit the site')}
                </a>
              )}
              {current.repository && (
                <a href={current.repository} target="_blank" rel="noopener noreferrer">
                  {t('Ver el código', 'See the code')}
                </a>
              )}
            </div>
          </div>
          <button type="button" className="sheet-close" aria-label={t('Cerrar', 'Close')} onClick={() => dialog.current?.close()}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 4l12 12M16 4L4 16" />
            </svg>
          </button>
        </div>
      </dialog>
    </section>
  )
}
