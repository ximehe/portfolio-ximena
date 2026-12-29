import { useRef } from 'react'
import front from '../assets/character/camina-adelante.webp'
import farArm from '../assets/character/camina-brazo-atras.webp'
import nearArm from '../assets/character/camina-brazo.webp'
import back from '../assets/character/camina-atras.webp'
import body from '../assets/character/camina-cuerpo.webp'
import hair from '../assets/character/camina-pelo.webp'
import gardenNightTall from '../assets/scenes/jardin-vertical-noche.webp'
import gardenTall from '../assets/scenes/jardin-vertical.webp'
import gardenNight from '../assets/scenes/jardin-noche.webp'
import garden from '../assets/scenes/jardin.webp'
import { useLang } from '../data/lang'
import { useNight } from '../data/night'
import { journey } from '../data/journey'
import { useWalk } from './useWalk'
import Perch from '../effects/Perch'
import './scene.css'
import './journey.css'

export default function Journey() {
  const { t } = useLang()
  const night = useNight()
  const section = useRef<HTMLElement>(null)
  useWalk(section)

  return (
    <section ref={section} id="recorrido" className="journey" aria-labelledby="journey-title">
      <div className="scene journey-view">
      <div className="scene-stage">
        <picture>
          <source media="(max-aspect-ratio: 1/1)" srcSet={night ? gardenNightTall : gardenTall} width={1125} height={2000} />
          <img className="scene-bg" src={night ? gardenNight : garden} width={2000} height={1125} alt="" loading="lazy" />
        </picture>
      </div>

      <div className="scene-copy">
        <h2 id="journey-title">{t('Mi recorrido', 'My journey')}</h2>
        <ol className="signs">
          {journey.map((step) => (
            <li key={step.when[0]} className="sign">
              <p className="sign-when">{t(...step.when)}</p>
              <h3>{t(...step.title)}</h3>
              <p className="sign-place">{t(...step.place)}</p>
              <p>{t(...step.description)}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="walker" role="img" aria-label={t('Ilustración de Ximena caminando con una mochila por el jardín', 'Illustration of Ximena walking through the garden with a backpack')}>
        <span className="walker-shadow" />
        <Perch wide={[150, 22]} tall={[125, 6]} floating />
        <div className="walker-turn">
          <div className="walker-body">
            <img src={hair} alt="" />
            <img className="walker-far-arm" src={farArm} alt="" />
            <img className="walker-back" src={back} alt="" />
            <img className="walker-front" src={front} alt="" />
            <img src={body} alt="" />
            <img className="walker-near-arm" src={nearArm} alt="" />
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}
