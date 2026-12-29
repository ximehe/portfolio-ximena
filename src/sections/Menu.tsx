import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { setLang, type Text, useLang } from '../data/lang'
import './menu.css'

const rooms: { id: string; name: Text }[] = [
  { id: 'inicio', name: ['Inicio', 'Home'] },
  { id: 'sobre-mi', name: ['Sobre mí', 'About me'] },
  { id: 'habilidades', name: ['Habilidades', 'Skills'] },
  { id: 'proyectos', name: ['Proyectos', 'Projects'] },
  { id: 'recorrido', name: ['Recorrido', 'Journey'] },
  { id: 'contacto', name: ['Contacto', 'Contact'] },
]

export default function Menu() {
  const { lang, t } = useLang()
  const menu = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const [current, setCurrent] = useState(0)
  const [open, setOpen] = useState(false)

  // El ambiente actual es el que cruza una línea apenas por encima del medio de la pantalla.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting)
        if (entry) setCurrent(rooms.findIndex((room) => room.id === entry.target.id))
      },
      { rootMargin: '-45% 0px -55%' },
    )
    for (const { id } of rooms) observer.observe(document.getElementById(id)!)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onPointer = (event: PointerEvent) => {
      if (!menu.current!.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggle.current!.focus()
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  // Los textos no miden igual en los dos idiomas: el ambiente que se está mirando queda en su lugar.
  function switchLang() {
    const room = document.getElementById(rooms[current].id)!
    const top = room.getBoundingClientRect().top
    flushSync(() => setLang(lang === 'es' ? 'en' : 'es'))
    scrollBy({ top: room.getBoundingClientRect().top - top, behavior: 'instant' })
  }

  return (
    <nav ref={menu} className="menu" aria-label={t('Secciones', 'Sections')} data-swing={current % 2} data-open={open}>
      <button
        ref={toggle}
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="menu-rooms"
        onClick={() => setOpen(!open)}
      >
        <span className="sr-only">{t('Menú, estás en', 'Menu, you are in')} </span>
        {t(...rooms[current].name)}
        <svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true">
          <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </button>
      <ul id="menu-rooms" className="menu-rooms">
        {rooms.map((room, index) => (
          <li key={room.id}>
            <a href={`#${room.id}`} aria-current={index === current ? 'location' : undefined} onClick={() => setOpen(false)}>
              {t(...room.name)}
            </a>
          </li>
        ))}
        <li className="menu-extras">
          <button type="button" className="menu-lang" lang={t('en', 'es')} onClick={switchLang}>
            <span className="sr-only">{t('Switch to English', 'Cambiar a español')}</span>
            <span aria-hidden="true" data-on={lang === 'es'}>
              ES
            </span>
            <span aria-hidden="true" data-on={lang === 'en'}>
              EN
            </span>
          </button>
        </li>
      </ul>
    </nav>
  )
}
