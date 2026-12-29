import { useState } from 'react'
import emptyHands from '../assets/character/carta-vacia.webp'
import character from '../assets/character/ximena-carta.webp'
import doorNightTall from '../assets/scenes/entrada-vertical-noche.webp'
import doorTall from '../assets/scenes/entrada-vertical.webp'
import doorNight from '../assets/scenes/entrada-noche.webp'
import door from '../assets/scenes/entrada.webp'
import { copyText } from '../data/copyText'
import { type Text, useLang } from '../data/lang'
import { useNight } from '../data/night'
import { links } from '../data/links'
import Perch from '../effects/Perch'
import Logo from './Logo'
import './scene.css'
import './contact.css'

const channels = [
  { name: 'LinkedIn', detail: 'ximehernandez', href: links.linkedin },
  { name: 'GitHub', detail: 'ximehe', href: links.github },
  { name: 'Instagram', detail: '@xime.dev', href: links.instagram },
  { name: 'Mi CV', detail: 'PDF', href: links.cv },
]

const messages: Record<string, Text> = {
  copied: ['Listo, ya lo tenés copiado.', 'Done, it is copied.'],
  failed: ['No se pudo copiar. Seleccioná la dirección de arriba.', 'It could not be copied. Please select the address above.'],
}

export default function Contact() {
  const { t } = useLang()
  const night = useNight()
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)

  async function copyEmail() {
    try {
      await copyText(links.email)
      setMessage('copied')
      setSending(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    } catch {
      setMessage('failed')
    }
  }

  return (
    <section id="contacto" className="scene contact" aria-labelledby="contact-title">
      <div className="scene-stage">
        <picture>
          <source media="(max-aspect-ratio: 1/1)" srcSet={night ? doorNightTall : doorTall} width={1125} height={2000} />
          <img className="scene-bg" src={night ? doorNight : door} width={2000} height={1125} alt="" loading="lazy" />
        </picture>
        <span className="scene-leaf-shadow" />
        <span className="scene-shadow" />
        <div className="scene-character">
          <img
            src={character}
            width={586}
            height={1070}
            alt={t(
              'Ilustración de Ximena en la puerta de su casa, con una carta en las manos',
              'Illustration of Ximena at her front door, holding a letter',
            )}
            loading="lazy"
          />
          {/* Al copiar el email, la carta sale de las manos y entra en el buzón. */}
          {sending && (
            <>
              <img className="letter-gone" src={emptyHands} alt="" onAnimationEnd={() => setSending(false)} />
              <span className="letter">
                <svg viewBox="0 0 178 125">
                  <path d="M2 2h174v121H2z" fill="#fbe8c8" />
                  <path d="M3 122l62-59m110 59l-62-59" />
                  <path d="M2 3c4 10 10 14 18 21l57 47c8 6 16 6 24 0l57-47c8-7 14-11 18-21z" fill="#fdefd3" />
                  <path d="M2 2h174v121H2z" />
                </svg>
              </span>
            </>
          )}
        </div>
        {sending && <span className="letter-star">✦</span>}
        <Perch wide={[87.8, 53.2]} tall={[86.5, 64.4]} tilt={76} last />
      </div>

      <div className="scene-copy">
        <h2 id="contact-title">{t('¿Hablamos?', "Let's talk")}</h2>
        <p>
          {t(
            'Si tenés un proyecto, una propuesta de trabajo o ganas de saludar, escribime.',
            'If you have a project, a job offer or just want to say hi, write to me.',
          )}
        </p>
        <a className="contact-email" href={`mailto:${links.email}`}>
          {links.email}
        </a>
        <button type="button" className="contact-copy" onClick={copyEmail}>
          {t('Copiar email', 'Copy email')}
        </button>
        <p className="contact-status" role="status">
          {message && t(...messages[message])}
        </p>
        <ul className="contact-links">
          {channels.map((channel) => (
            <li key={channel.name}>
              <a href={typeof channel.href === 'string' ? channel.href : t(...channel.href)} target="_blank" rel="noopener noreferrer">
                <Logo name={channel.name} />
                <span>
                  <strong>{channel.name === 'Mi CV' ? t('Mi CV', 'My CV') : channel.name}</strong>
                  {channel.detail}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
