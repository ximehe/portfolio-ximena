import { useEffect, useRef, useState } from 'react'
import './menu.css'

const rooms = [
  { id: 'inicio', name: 'Inicio' },
  { id: 'sobre-mi', name: 'Sobre mí' },
  { id: 'habilidades', name: 'Habilidades' },
  { id: 'proyectos', name: 'Proyectos' },
  { id: 'recorrido', name: 'Recorrido' },
  { id: 'contacto', name: 'Contacto' },
]

export default function Menu() {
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

  return (
    <nav ref={menu} className="menu" aria-label="Secciones" data-swing={current % 2} data-open={open}>
      <button
        ref={toggle}
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="menu-rooms"
        onClick={() => setOpen(!open)}
      >
        <span className="sr-only">Menú, estás en </span>
        {rooms[current].name}
        <svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true">
          <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </button>
      <ul id="menu-rooms" className="menu-rooms">
        {rooms.map((room, index) => (
          <li key={room.id}>
            <a href={`#${room.id}`} aria-current={index === current ? 'location' : undefined} onClick={() => setOpen(false)}>
              {room.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
