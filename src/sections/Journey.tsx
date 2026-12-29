import { useRef } from 'react'
import front from '../assets/character/camina-adelante.webp'
import farArm from '../assets/character/camina-brazo-atras.webp'
import nearArm from '../assets/character/camina-brazo.webp'
import back from '../assets/character/camina-atras.webp'
import body from '../assets/character/camina-cuerpo.webp'
import hair from '../assets/character/camina-pelo.webp'
import { useLang } from '../data/lang'
import { journey } from '../data/journey'
import { useWalk } from './useWalk'
import Perch from '../effects/Perch'
import Backdrop from './Backdrop'
import './scene.css'
import './journey.css'

export default function Journey() {
  const { t } = useLang()
  const section = useRef<HTMLElement>(null)
  useWalk(section)

  return (
    <section ref={section} id="recorrido" className="journey" aria-labelledby="journey-title">
      <div className="scene journey-view">
      <div className="scene-stage">
        <Backdrop scene="jardin" className="scene-bg" />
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
            <img src={hair} alt="" loading="lazy" />
            <img className="walker-far-arm" src={farArm} alt="" loading="lazy" />
            <img className="walker-back" src={back} alt="" loading="lazy" />
            <img className="walker-front" src={front} alt="" loading="lazy" />
            <img src={body} alt="" loading="lazy" />
            <img className="walker-near-arm" src={nearArm} alt="" loading="lazy" />
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}
