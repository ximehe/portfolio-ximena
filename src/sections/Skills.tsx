import character from '../assets/character/ximena-laptop.webp'
import deskTall from '../assets/scenes/escritorio-vertical.webp'
import desk from '../assets/scenes/escritorio.webp'
import { skillGroups } from '../data/skills'
import './scene.css'
import './skills.css'

export default function Skills() {
  return (
    <section id="habilidades" className="scene skills" aria-labelledby="skills-title">
      <div className="scene-stage">
        <picture>
          <source media="(max-aspect-ratio: 1/1)" srcSet={deskTall} width={1125} height={2000} />
          <img className="scene-bg" src={desk} width={2000} height={1125} alt="" loading="lazy" />
        </picture>
        <span className="scene-leaf-shadow" />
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
      </div>

      <div className="scene-copy">
        <h2 id="skills-title">Con qué trabajo</h2>
        <dl className="skills-list">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <dt>{group.title}</dt>
              <dd className="skills-names">{group.skills.join(', ')}</dd>
              <dd className="skills-context">{group.context}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
