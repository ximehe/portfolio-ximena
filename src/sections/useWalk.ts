import { type RefObject, useEffect, useState } from 'react'

const SWING = 20 // grados que se cierra cada pierna al dar el paso
const ARMS = 18 // grados que vuelve cada brazo hacia el cuerpo
const STEP = 0.36 // largo de un paso, en alturas del personaje
const RISE = 0.034 // cuánto sube el cuerpo cuando las piernas se juntan

const clamp = (value: number) => Math.min(1, Math.max(0, value))

/** Hace caminar al personaje según el scroll y planta los carteles a su paso. */
export function useWalk(section: RefObject<HTMLElement | null>) {
  const [still, setStill] = useState(false)

  useEffect(() => {
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setStill(reducedMotion.matches)
    update()
    reducedMotion.addEventListener('change', update)
    return () => reducedMotion.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const root = section.current
    if (!root || still) return

    const find = (selector: string) => root.querySelector<HTMLElement>(selector)!
    const walker = find('.walker')
    const body = find('.walker-body')
    const front = find('.walker-front')
    const back = find('.walker-back')
    const farArm = find('.walker-far-arm')
    const nearArm = find('.walker-near-arm')
    const signs = [...root.querySelectorAll<HTMLElement>('.sign')]
    const vertical = matchMedia('(max-aspect-ratio: 1/1)')

    let current = 0
    let frame = 0
    root.classList.add('is-walking')

    function target() {
      const box = root!.getBoundingClientRect()
      if (!vertical.matches) return clamp(-box.top / (box.height - innerHeight) / 0.94)
      // En vertical camina mientras el sendero entra en pantalla.
      const pending = box.bottom - innerHeight
      return clamp((walker.offsetHeight * 0.9 - pending) / (walker.offsetHeight * 0.9 + innerHeight * 0.2))
    }

    function draw() {
      const goal = target()
      const gap = goal - current
      const done = Math.abs(gap) < 0.0005
      current = done ? goal : current + gap * 0.12

      const width = root!.clientWidth
      const start = vertical.matches ? -walker.offsetWidth : width * 0.01
      const end = vertical.matches ? (width - walker.offsetWidth) * 0.55 : width * 0.98 - walker.offsetWidth
      const x = start + (end - start) * current
      const height = walker.offsetHeight
      const closed = (1 - Math.cos((2 * Math.PI * (x - start)) / (height * STEP))) / 2

      walker.style.transform = `translateX(${x}px)`
      body.style.transform = `translateY(${-closed * RISE * height}px)`
      front.style.transform = `rotate(${closed * SWING}deg)`
      back.style.transform = `rotate(${-closed * SWING}deg)`
      farArm.style.transform = `rotate(${closed * ARMS}deg)`
      nearArm.style.transform = `rotate(${-closed * ARMS}deg)`
      if (Math.abs(gap) > 0.003) walker.classList.toggle('is-returning', gap < 0)

      for (const sign of signs) {
        const box = sign.getBoundingClientRect()
        const reached = vertical.matches
          ? box.top < innerHeight * 0.85
          : current > 0.005 && x + walker.offsetWidth * 0.75 > box.left
        if (reached) sign.classList.add('is-planted')
      }
      frame = done ? 0 : requestAnimationFrame(draw)
    }

    function wake() {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    // Solo trabaja mientras la sección está cerca de la pantalla.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        addEventListener('scroll', wake, { passive: true })
        wake()
      } else {
        removeEventListener('scroll', wake)
      }
    })
    observer.observe(root)
    addEventListener('resize', wake)
    wake()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      removeEventListener('scroll', wake)
      removeEventListener('resize', wake)
      root.classList.remove('is-walking')
      walker.classList.remove('is-returning')
      for (const part of [walker, body, front, back, farArm, nearArm]) part.style.transform = ''
    }
  }, [section, still])
}
