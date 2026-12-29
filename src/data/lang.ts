import { useSyncExternalStore } from 'react'

export type Lang = 'es' | 'en'
/** Un texto en sus dos idiomas: español e inglés. */
export type Text = [es: string, en: string]

const KEY = 'idioma'
const listeners = new Set<() => void>()
let current: Lang = 'es'
try {
  if (localStorage.getItem(KEY) === 'en') current = 'en'
} catch {
  // Sin permiso para guardar, la página abre siempre en español.
}
document.documentElement.lang = current

export function setLang(lang: Lang) {
  current = lang
  document.documentElement.lang = lang
  try {
    localStorage.setItem(KEY, lang)
  } catch {
    // Vale solo para esta visita.
  }
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/** Nombres de tecnologías y proyectos que cambian en inglés. */
const englishNames: Record<string, string> = {
  'APIs REST': 'REST APIs',
  'Orientación a objetos': 'Object orientation',
  POO: 'OOP',
  'API de e-Mercado': 'e-Mercado API',
  'Portfolio anterior': 'Previous portfolio',
}

export function useLang() {
  const lang = useSyncExternalStore(subscribe, () => current)
  return {
    lang,
    t: <T,>(es: T, en: T) => (lang === 'es' ? es : en),
    nameOf: (name: string) => (lang === 'es' ? name : (englishNames[name] ?? name)),
  }
}
