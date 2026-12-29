import { useState } from 'react'
import character from '../assets/character/ximena-sentada.webp'
import cornerTall from '../assets/scenes/rincon-vertical.webp'
import corner from '../assets/scenes/rincon.webp'
import Perch from '../effects/Perch'
import Wind from '../effects/Wind'
import { cornerPlants } from '../effects/plants'
import './scene.css'
import './about.css'

export default function About() {
  const [lampOn, setLampOn] = useState(false)

  return (
    <section id="sobre-mi" className="scene about" aria-labelledby="about-title">
      <div className="scene-stage">
        <picture>
          <source media="(max-aspect-ratio: 1/1)" srcSet={cornerTall} width={1125} height={2000} />
          <img className="scene-bg" src={corner} width={2000} height={1125} alt="" loading="lazy" />
        </picture>
        <Wind painting={cornerPlants} className="scene-bg" />
        <span className="scene-leaf-shadow" />
        <span className={`about-glow ${lampOn ? 'is-on' : ''}`} />
        <button
          type="button"
          className="about-lamp"
          aria-label="Luz de la lámpara"
          aria-pressed={lampOn}
          onClick={() => setLampOn((on) => !on)}
        />
        <span className="scene-shadow" />
        <div className="scene-character">
          <img
            src={character}
            width={753}
            height={1088}
            alt="Ilustración de Ximena sentada en la alfombra con una taza entre las manos"
            loading="lazy"
          />
          <svg className="about-steam" viewBox="0 0 60 80" aria-hidden="true">
            <path d="M22 76C10 60 34 48 22 30S28 10 24 4" />
            <path d="M40 76C30 62 50 52 40 36S46 18 42 12" />
          </svg>
        </div>
        <Perch wide={[43.5, 72.5]} tall={[67, 80]} tilt={-38} />
      </div>

      <div className="scene-copy">
        <h2 id="about-title">Un poco sobre mí</h2>
        <p>
          Soy estudiante de Ingeniería en Computación en la Universidad de la República, en Uruguay, y me dedico al
          desarrollo web, sobre todo a frontend.
        </p>
        <p>
          Antes trabajé dos años como analista de datos en Arbusta, en proyectos para Mercado Libre. Mi trabajo era
          encontrar errores e inconsistencias y ayudar a resolverlos.
        </p>
        <p>Hoy pongo esa misma atención en cada página que hago, para proyectos propios y para clientes reales.</p>
      </div>
    </section>
  )
}
