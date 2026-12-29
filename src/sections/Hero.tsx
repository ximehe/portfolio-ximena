import body from '../assets/character/saludo-cuerpo.webp'
import hand from '../assets/character/saludo-mano.webp'
import cuff from '../assets/character/saludo-puno.webp'
import { useLang } from '../data/lang'
import { links } from '../data/links'
import Gaze from '../effects/Gaze'
import Perch from '../effects/Perch'
import Wind from '../effects/Wind'
import { studioPlants } from '../effects/plants'
import Backdrop from './Backdrop'
import './hero.css'

const TALL = '(max-aspect-ratio: 5/8)'

export default function Hero() {
  const { t } = useLang()

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="stage">
        <Backdrop scene="estudio" className="stage-bg" media={{ tall: TALL }} first />
        <Wind painting={studioPlants} className="stage-bg" />
        <Backdrop scene="estudio" className="stage-leaf-shadow" media={{ tall: TALL }} />
        <span className="stage-sun" />
        <span className="stage-shadow" />
        <div className="stage-character">
          <img
            className="character-body"
            src={body}
            width={550}
            height={1122}
            alt={t(
              'Ilustración de Ximena, con rulos y lentes, saludando con la mano',
              'Illustration of Ximena, with curly hair and glasses, waving hello',
            )}
          />
          <Gaze />
          <img className="character-hand" src={hand} alt="" />
          <img className="character-cuff" src={cuff} alt="" />
        </div>
        <Perch wide={[17, 85]} tall={[14, 88]} tilt={62} />
      </div>

      <header className="relative z-10 flex items-center justify-between gap-4 py-5 pr-[calc(4vw+140px)] sm:pr-[calc(4vw+180px)] pl-5 sm:pl-[5vw] xl:pr-[5vw]">
        <span className="font-display text-2xl whitespace-nowrap sm:text-3xl">Ximena Hernández</span>
        <nav aria-label={t('Enlaces', 'Links')} className="hidden items-center gap-6 rounded-full bg-[#fbeed3]/90 px-5 py-2 font-semibold sm:flex">
          <a className="hero-link" href={links.github}>GitHub</a>
          <a className="hero-link" href={links.linkedin}>LinkedIn</a>
          <a className="hero-link" href={t(...links.cv)} download>CV</a>
        </nav>
      </header>

      <div className="hero-copy">
        <p className="text-lg font-medium lg:text-2xl">{t('Hola, soy', "Hi, I'm")}</p>
        <h1 id="hero-title" className="hero-title">
          Ximena
          <br />
          Hernández
        </h1>
        <p className="hero-role">
          {t('Desarrolladora de software', 'Software developer')}
          <br />
          {t('y estudiante de Ingeniería en Computación.', 'and Computer Engineering student.')}
        </p>
        <p className="hero-text">
          {t(
            'Me gusta convertir ideas en aplicaciones web funcionales, aprender nuevas tecnologías y seguir creciendo a través de proyectos reales.',
            'I enjoy turning ideas into working web applications, learning new technologies and growing through real projects.',
          )}
        </p>
        <a href="#sobre-mi" className="hero-cta">
          {t('Explorá mi mundo', 'Explore my world')} <span aria-hidden="true">✦</span>
        </a>
      </div>
    </section>
  )
}
