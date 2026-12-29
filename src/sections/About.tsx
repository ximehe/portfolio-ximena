import { useState } from 'react'
import character from '../assets/character/ximena-sentada.webp'
import cornerNightTall from '../assets/scenes/rincon-vertical-noche.webp'
import cornerTall from '../assets/scenes/rincon-vertical.webp'
import cornerNight from '../assets/scenes/rincon-noche.webp'
import corner from '../assets/scenes/rincon.webp'
import { useLang } from '../data/lang'
import { useNight } from '../data/night'
import Perch from '../effects/Perch'
import Wind from '../effects/Wind'
import { cornerPlants } from '../effects/plants'
import './scene.css'
import './about.css'

export default function About() {
  const { t } = useLang()
  const night = useNight()
  // De noche arranca prendida; si alguien la toca, queda como la dejó.
  const [lamp, setLamp] = useState<boolean>()
  const lampOn = lamp ?? night

  return (
    <section id="sobre-mi" className="scene about" aria-labelledby="about-title">
      <div className="scene-stage">
        <picture>
          <source media="(max-aspect-ratio: 1/1)" srcSet={night ? cornerNightTall : cornerTall} width={1125} height={2000} />
          <img className="scene-bg" src={night ? cornerNight : corner} width={2000} height={1125} alt="" loading="lazy" />
        </picture>
        <Wind painting={cornerPlants} className="scene-bg" />
        <span className="scene-leaf-shadow" />
        <span className={`about-glow ${lampOn ? 'is-on' : ''}`} />
        <button
          type="button"
          className="about-lamp"
          aria-label={t('Luz de la lámpara', 'Lamp light')}
          aria-pressed={lampOn}
          onClick={() => setLamp(!lampOn)}
        />
        <span className="scene-shadow" />
        <div className="scene-character">
          <img
            src={character}
            width={753}
            height={1088}
            alt={t(
              'Ilustración de Ximena sentada en la alfombra con una taza entre las manos',
              'Illustration of Ximena sitting on the rug, holding a mug',
            )}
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
        <h2 id="about-title">{t('Un poco sobre mí', 'A bit about me')}</h2>
        {t(
          <>
            <p>
              Soy estudiante de <strong>Ingeniería en Computación</strong> en la Universidad de la República y
              desarrolladora en formación, con experiencia profesional en tecnología y análisis de datos.
            </p>
            <p>
              Durante dos años trabajé como <strong>analista de datos</strong> en proyectos para Mercado Libre, donde
              desarrollé habilidades de análisis, resolución de problemas, atención al detalle y trabajo en equipo.
            </p>
            <p>
              Actualmente estoy enfocada en el <strong>desarrollo de software</strong>, especialmente en tecnologías web. A
              través de proyectos personales y trabajos para <strong>clientes reales</strong>, continúo fortaleciendo mis
              conocimientos y aprendiendo nuevas tecnologías para crecer como desarrolladora.
            </p>
          </>,
          <>
            <p>
              I'm a <strong>Computer Engineering</strong> student at Universidad de la República and a developer in
              training, with professional experience in technology and data analysis.
            </p>
            <p>
              For two years I worked as a <strong>data analyst</strong> on projects for Mercado Libre, where I developed
              skills in analysis, problem solving, attention to detail and teamwork.
            </p>
            <p>
              I'm currently focused on <strong>software development</strong>, especially web technologies. Through
              personal projects and work for <strong>real clients</strong>, I keep strengthening my knowledge and
              learning new technologies to grow as a developer.
            </p>
          </>,
        )}
      </div>
    </section>
  )
}
