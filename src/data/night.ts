import { flushSync } from 'react-dom'
import { createSetting } from './setting'

const setting = createSetting<'dia' | 'noche'>('luz', ['dia', 'noche'], (light) => {
  document.documentElement.dataset.light = light
})

export const useNight = () => setting.use() === 'noche'

/** Espera las pinturas que se están viendo, para no mostrar una escena a medio cambiar. */
function paintingsReady() {
  const shown = [...document.querySelectorAll<HTMLImageElement>('.stage-bg, .scene-bg, .projects-bg')].filter((image) => {
    const box = image.getBoundingClientRect()
    return image instanceof HTMLImageElement && box.bottom > 0 && box.top < innerHeight
  })
  const timeout = new Promise((done) => setTimeout(done, 1500))
  return Promise.race([Promise.allSettled(shown.map((image) => image.decode())), timeout])
}

/** El día se funde con la noche donde el navegador lo permite. */
export function setNight(night: boolean) {
  const change = () => flushSync(() => setting.set(night ? 'noche' : 'dia'))
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change()
  document.startViewTransition(async () => {
    change()
    await paintingsReady()
  })
}
