import body from '../assets/character/saludo-cuerpo.webp'
import hand from '../assets/character/saludo-mano.webp'
import cuff from '../assets/character/saludo-puno.webp'
import vine from '../assets/scenes/estudio-enredadera.webp'
import plant from '../assets/scenes/estudio-planta.webp'
import vineTall from '../assets/scenes/estudio-vertical-enredadera.webp'
import plantTall from '../assets/scenes/estudio-vertical-planta.webp'
import studioTall from '../assets/scenes/estudio-vertical.webp'
import studio from '../assets/scenes/estudio.webp'
import { links } from '../data/links'
import './hero.css'

const TALL = '(max-aspect-ratio: 5/8)'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="stage">
        <picture>
          <source media={TALL} srcSet={studioTall} width={1125} height={2000} />
          <img className="stage-bg" src={studio} width={2000} height={1125} alt="" fetchPriority="high" />
        </picture>
        <span className="stage-leaf-shadow" />
        <picture>
          <source media={TALL} srcSet={plantTall} />
          <img className="stage-plant" src={plant} alt="" />
        </picture>
        <picture>
          <source media={TALL} srcSet={vineTall} />
          <img className="stage-vine" src={vine} alt="" />
        </picture>
        <span className="stage-sun" />
        <span className="stage-shadow" />
        <div className="stage-character">
          <img
            className="character-body"
            src={body}
            width={550}
            height={1122}
            alt="Ilustración de Ximena, con rulos y lentes, saludando con la mano"
          />
          <img className="character-hand" src={hand} alt="" />
          <img className="character-cuff" src={cuff} alt="" />
        </div>
      </div>

      <header className="relative z-10 flex items-center justify-between gap-4 px-5 py-5 sm:px-[5vw]">
        <span className="font-serif text-xl sm:text-2xl">Ximena Hernández</span>
        <nav aria-label="Enlaces" className="flex items-center gap-6 font-semibold">
          <a className="hero-link" href={links.github}>GitHub</a>
          <a className="hero-link" href={links.linkedin}>LinkedIn</a>
          <a className="hero-link" href={links.cv} download>CV</a>
          <a className="rounded-full bg-ink px-5 py-2.5 text-white transition-colors hover:bg-black" href={`mailto:${links.email}`}>
            Escribime
          </a>
        </nav>
      </header>

      <div className="hero-copy">
        <p className="text-lg font-medium lg:text-2xl">Hola, soy</p>
        <h1 id="hero-title" className="hero-title">
          Ximena
          <br />
          Hernández
        </h1>
        <p className="mt-4 max-w-[36ch] text-[1.05rem] leading-relaxed font-medium lg:mt-6 lg:text-xl">
          Desarrolladora, creadora y soñadora. Convierto ideas en experiencias digitales, un proyecto a la vez.
        </p>
        <button type="button" className="hero-cta">
          Explorá mi mundo <span aria-hidden="true">✦</span>
        </button>
      </div>
    </section>
  )
}
