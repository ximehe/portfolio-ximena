import { useState } from 'react'
import character from '../assets/character/ximena-laptop.webp'
import deskTall from '../assets/scenes/escritorio-vertical.webp'
import desk from '../assets/scenes/escritorio.webp'
import { projectsWith, skillGroups } from '../data/skills'
import Perch from '../effects/Perch'
import Wind from '../effects/Wind'
import { deskPlants } from '../effects/plants'
import './scene.css'
import './skills.css'

export default function Skills() {
  const [skill, setSkill] = useState('')
  const used = skill ? projectsWith(skill) : []

  return (
    <section id="habilidades" className="scene skills" aria-labelledby="skills-title">
      <div className="scene-stage">
        <picture>
          <source media="(max-aspect-ratio: 1/1)" srcSet={deskTall} width={1125} height={2000} />
          <img className="scene-bg" src={desk} width={2000} height={1125} alt="" loading="lazy" />
        </picture>
        <Wind painting={deskPlants} className="scene-bg" />
        <span className="scene-leaf-shadow" />
        {/* La key reinicia la animación al cambiar de herramienta. */}
        {skill && (
          <div key={skill} className="desk" aria-hidden="true">
            <div className="monitor">
              <strong>{skill}</strong>
              {used.length > 0 && <span>{used.length === 1 ? '1 proyecto' : `${used.length} proyectos`}</span>}
            </div>
            {used.slice(0, 4).map((project) => (
              <figure key={project.slug} className="pinned">
                {project.image ? (
                  <img src={project.image} alt="" className={project.logo ? 'is-logo' : undefined} />
                ) : (
                  <span className="pinned-title">{project.title}</span>
                )}
                <figcaption>{project.title}</figcaption>
              </figure>
            ))}
            {used.length === 0 && <p className="pinned pinned-note">En mi caja de herramientas</p>}
          </div>
        )}
        <span className="scene-shadow" />
        <div className="scene-character">
          <img
            src={character}
            width={694}
            height={1075}
            alt="Ilustración de Ximena sentada en una silla, escribiendo en su laptop"
            loading="lazy"
          />
        </div>
        <Perch wide={[76, 39.6]} tall={[56, 57.2]} tilt={74} />
      </div>

      <div className="scene-copy">
        <h2 id="skills-title">Con qué trabajo</h2>
        <p className="skills-hint">Elegí una herramienta y mirá el corcho.</p>
        <dl className="skills-list">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <dt>{group.title}</dt>
              <dd className="skills-names">
                {group.skills.map((name) => (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={name === skill}
                    onPointerEnter={(event) => event.pointerType === 'mouse' && setSkill(name)}
                    onFocus={() => setSkill(name)}
                    onClick={() => setSkill(name)}
                  >
                    {name}
                  </button>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <p className="skills-used" role="status">
          {skill && (used.length ? `${skill}: ${used.map((project) => project.title).join('; ')}.` : `${skill}: en mi caja de herramientas.`)}
        </p>
      </div>
    </section>
  )
}
