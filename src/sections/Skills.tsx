import { type CSSProperties, useState } from 'react'
import finger1 from '../assets/character/dedo-1.webp'
import finger2 from '../assets/character/dedo-2.webp'
import finger3 from '../assets/character/dedo-3.webp'
import finger4 from '../assets/character/dedo-4.webp'
import character from '../assets/character/laptop-cuerpo.webp'
import boardLong from '../assets/scenes/tablero-largo.webp'
import boardTall from '../assets/scenes/tablero-vertical.webp'
import board from '../assets/scenes/tablero.webp'
import { boardColumns, boardRows, projectsWith, skillGroups } from '../data/skills'
import Perch from '../effects/Perch'
import Wind from '../effects/Wind'
import { boardPlants } from '../effects/plants'
import Logo from './Logo'
import './scene.css'
import './skills.css'

// Del más lejano al más cercano, para que se tapen en orden.
const fingers = [finger4, finger3, finger2, finger1]

/** `onShow` avisa qué herramienta iluminar en Mis proyectos. */
export default function Skills({ onShow }: { onShow: (skill: string) => void }) {
  const [skill, setSkill] = useState('')
  // Tocar otra vez la elegida la suelta, y se apaga también lo iluminado en Mis proyectos.
  function pick(name: string) {
    setSkill(name === skill ? '' : name)
    onShow('')
  }

  const count = skill ? projectsWith(skill).length : 0

  return (
    <section id="habilidades" className="scene skills" aria-labelledby="skills-title">
      <div className="scene-copy">
        <h2 id="skills-title">Con qué trabajo</h2>
      </div>

      <div className="scene-stage">
        <picture>
          <source media="(max-aspect-ratio: 1/1) and (min-width: 600px)" srcSet={boardTall} width={1125} height={2000} />
          <source media="(max-aspect-ratio: 1/1)" srcSet={boardLong} width={1125} height={2984} />
          <img className="scene-bg" src={board} width={2000} height={1125} alt="" loading="lazy" />
        </picture>
        <Wind painting={boardPlants} className="scene-bg" />

        <div className="board">
          <div className="board-tools" style={{ '--cols': boardColumns(), '--rows': boardRows() } as CSSProperties}>
            {skillGroups.map((group) => (
              <div key={group.title} className="board-group">
                <h3>{group.title}</h3>
                <ul>
                  {group.skills.map((name) => (
                    <li key={name}>
                      <button type="button" className="tool" aria-pressed={name === skill} onClick={() => pick(name)}>
                        <Logo name={name} />
                        <span>{name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="tool-note" role="status">
          {skill ? (
            <>
              <strong>{skill}</strong>
              <p>{count === 0 ? 'En mi caja de herramientas.' : `La usé en ${count} ${count === 1 ? 'proyecto' : 'proyectos'}.`}</p>
              {count > 0 && (
                <a href="#proyectos" onClick={() => onShow(skill)}>
                  {count === 1 ? 'Ver cuál' : 'Ver cuáles'}
                </a>
              )}
            </>
          ) : (
            <p>Elegí una herramienta y te cuento dónde la usé.</p>
          )}
        </div>

        <span className="scene-shadow" />
        <div className="scene-character">
          <img
            src={character}
            width={694}
            height={1075}
            alt="Ilustración de Ximena sentada en una silla, escribiendo en su laptop"
            loading="lazy"
          />
          {fingers.map((finger) => (
            <img key={finger} className="finger" src={finger} alt="" />
          ))}
        </div>
        <Perch wide={[56.5, 17.8]} tall={[78, 94.5]} tilt={74} />
      </div>
    </section>
  )
}
