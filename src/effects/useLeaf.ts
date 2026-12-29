import { useEffect } from 'react'
import leafImage from '../assets/scenes/hoja.webp'
import './leaf.css'

const RATIO = 0.643 // ancho sobre alto de la hoja
const PULL = 26 // qué tan fuerte la lleva el viento a su próximo lugar
const DRAG = 7.5
const LEAVES = 0.6 // altura de la pantalla en la que un lugar "se va" y la hoja se suelta
const ARRIVES = 0.87 // altura en la que el próximo lugar ya la recibe

const mix = (a: number, b: number, t: number) => a + (b - a) * t
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const smooth = (t: number) => t * t * (3 - 2 * t)

/**
 * La hoja representa a quien visita: se suelta de la planta de la portada, viaja con el scroll
 * y se posa en un lugar de cada ambiente, hasta llegar al buzón. Si acercás el mouse, sale volando.
 */
export function useLeaf() {
  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    let stop = still.matches ? undefined : start()
    const update = () => {
      stop?.()
      stop = still.matches ? undefined : start()
    }
    still.addEventListener('change', update)
    return () => {
      still.removeEventListener('change', update)
      stop?.()
    }
  }, [])
}

function start() {
  const perches = [...document.querySelectorAll<HTMLElement>('.perch')]
  const leaf = document.createElement('div')
  leaf.className = 'leaf'
  leaf.setAttribute('aria-hidden', 'true')
  leaf.style.backgroundImage = `url(${leafImage})`
  leaf.style.setProperty('--leaf-ratio', String(RATIO))

  let x = 0
  let y = 0
  let speedX = 0
  let speedY = 0
  let flight = 1 // 0 posada, 1 en pleno vuelo
  let landed: HTMLElement | null = null
  let frame = 0
  let last = 0
  let scared = 0

  /** Con el ambiente en su lugar la hoja sigue posada, aunque el lugar esté alto en el dibujo. */
  function leavingLine(perch: HTMLElement, top: number) {
    if (perch.dataset.floating === 'true') return innerHeight * 0.3
    const inRoom = top - perch.closest('section')!.getBoundingClientRect().top
    return Math.min(innerHeight * LEAVES, inRoom - innerHeight * 0.06)
  }

  function target(now: number) {
    const spots = perches.filter((perch) => perch.offsetParent).map((perch) => ({ perch, box: perch.getBoundingClientRect() }))
    let index = 0
    let t = 0
    for (; index < spots.length - 1; index++) {
      const gone = Math.max(0, leavingLine(spots[index].perch, spots[index].box.top) - spots[index].box.top)
      const pending = Math.max(0, spots[index + 1].box.top - innerHeight * ARRIVES)
      t = pending === 0 ? 1 : gone / (gone + pending)
      if (t < 1) break
      t = 0
    }
    const from = spots[index]
    const to = spots[Math.min(index + 1, spots.length - 1)]
    const time = now / 1000
    let goalX = mix(from.box.left, to.box.left, smooth(t))
    let goalY = mix(from.box.top, to.box.top, smooth(t))
    const floating = from.perch.dataset.floating === 'true'
    // Entre dos lugares planea de lado a lado, sin salirse de la pantalla.
    const air = floating ? 1 : Math.sin(Math.PI * t)
    if (t > 0 || floating) {
      goalX += Math.sin(t * Math.PI * 3 + time * 1.1) * Math.min(110, innerWidth * 0.1) * Math.sin(Math.PI * t)
      goalX += Math.sin(time * 1.6) * 16 * air
      goalY += Math.sin(time * 2.3) * 9 * air
      goalX = clamp(goalX, 30, innerWidth - 40)
      goalY = clamp(goalY, 90, innerHeight - 60)
    }
    return { goalX, goalY, perch: t === 0 && !floating ? from.perch : null, tilt: Number(from.perch.dataset.tilt) }
  }

  function place(now: number, tilt: number) {
    const time = now / 1000
    const lean = clamp(speedX * 0.07, -45, 45) + Math.sin(time * 2.2) * 26
    const angle = mix(tilt, lean, flight)
    const turnX = Math.cos(time * 1.9) * 42 * flight
    const turnY = Math.sin(time * 1.4) * 55 * flight
    leaf.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) perspective(400px) rotateX(${turnX}deg) rotateY(${turnY}deg) rotate(${angle}deg)`
  }

  function land(perch: HTMLElement, tilt: number) {
    landed = perch
    leaf.classList.remove('is-flying')
    leaf.style.transform = `translate(-50%, -50%) rotate(${tilt}deg)`
    perch.append(leaf)
    if (perch.dataset.last === 'true') sparkle(perch)
  }

  function takeOff() {
    landed = null
    flight = 0
    leaf.classList.add('is-flying')
    document.body.append(leaf)
  }

  function draw(now: number) {
    frame = requestAnimationFrame(draw)
    const step = Math.min((now - last) / 1000, 0.033)
    last = now
    const goal = target(now)
    if (landed) {
      const box = landed.getBoundingClientRect()
      x = box.left
      y = box.top
      if (goal.perch === landed) {
        // Posada no gasta nada: vuelve a despertarse con el scroll o el mouse.
        cancelAnimationFrame(frame)
        frame = 0
        return
      }
      speedX = speedY = 0
      takeOff()
    }
    speedX += ((goal.goalX - x) * PULL - speedX * DRAG) * step
    speedY += ((goal.goalY - y) * PULL - speedY * DRAG) * step
    x += speedX * step
    y += speedY * step
    const distance = Math.hypot(goal.goalX - x, goal.goalY - y)
    const speed = Math.hypot(speedX, speedY)
    const wanted = goal.perch ? Math.min(1, distance / 90 + speed / 500) : 1
    flight += (wanted - flight) * Math.min(1, step * 6)
    if (goal.perch && distance < 1.5 && speed < 14 && flight < 0.06) land(goal.perch, goal.tilt)
    else place(now, goal.tilt)
  }

  function wake() {
    if (frame) return
    last = performance.now()
    frame = requestAnimationFrame(draw)
  }

  function onPointer(event: PointerEvent) {
    const now = performance.now()
    if (now - scared < 900) return
    const box = leaf.getBoundingClientRect()
    const awayX = box.left + box.width / 2 - event.clientX
    const awayY = box.top + box.height / 2 - event.clientY
    const distance = Math.hypot(awayX, awayY)
    if (distance > 70) return
    scared = now
    if (landed) {
      const spot = landed.getBoundingClientRect()
      x = spot.left
      y = spot.top
      takeOff()
    }
    const force = 750 / Math.max(distance, 12)
    speedX += awayX * force + (Math.random() - 0.5) * 300
    speedY += awayY * force * 0.6 - 520
    flight = 1
    wake()
  }

  // Empieza en la planta de la portada, o donde corresponda si la página abre más abajo.
  const studio = document.querySelector('.stage')!.getBoundingClientRect()
  const first = target(performance.now())
  const fromPlant = scrollY < innerHeight * 0.3
  x = fromPlant ? studio.left + studio.width * (studio.width > studio.height ? 0.047 : 0.068) : first.goalX
  y = fromPlant ? studio.top + studio.height * (studio.width > studio.height ? 0.51 : 0.66) : first.goalY
  leaf.classList.add('is-flying')
  document.body.append(leaf)
  place(0, 0)
  const timer = setTimeout(wake, fromPlant ? 1100 : 0)
  if (fromPlant) speedX = 420
  const onScroll = () => {
    clearTimeout(timer)
    wake()
  }

  addEventListener('scroll', onScroll, { passive: true })
  addEventListener('resize', wake)
  addEventListener('pointermove', onPointer, { passive: true })
  addEventListener('pointerdown', onPointer, { passive: true })
  return () => {
    clearTimeout(timer)
    cancelAnimationFrame(frame)
    leaf.remove()
    removeEventListener('scroll', onScroll)
    removeEventListener('resize', wake)
    removeEventListener('pointermove', onPointer)
    removeEventListener('pointerdown', onPointer)
  }
}

/** Llegó al buzón: unas chispas para celebrar la visita. */
function sparkle(perch: HTMLElement) {
  for (const [index, [dx, dy]] of [[-46, -34], [6, -64], [52, -28]].entries()) {
    const star = document.createElement('span')
    star.className = 'leaf-star'
    star.textContent = '✦'
    star.style.setProperty('--dx', `${dx}px`)
    star.style.setProperty('--dy', `${dy}px`)
    star.style.setProperty('--wait', `${index * 0.09}s`)
    star.addEventListener('animationend', () => star.remove())
    perch.append(star)
  }
}
