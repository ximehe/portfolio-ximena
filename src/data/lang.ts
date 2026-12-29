import { createSetting } from './setting'

export type Lang = 'es' | 'en'
/** Un texto en sus dos idiomas: español e inglés. */
export type Text = [es: string, en: string]

const setting = createSetting<Lang>('idioma', ['es', 'en'], (lang) => {
  document.documentElement.lang = lang
  document.title = `Ximena Hernández | ${lang === 'es' ? 'Desarrolladora de software' : 'Software developer'}`
})
export const setLang = setting.set

/** Nombres de tecnologías y proyectos que cambian en inglés. */
const englishNames: Record<string, string> = {
  'APIs REST': 'REST APIs',
  'Orientación a objetos': 'Object orientation',
  POO: 'OOP',
  'API de e-Mercado': 'e-Mercado API',
  'Portfolio anterior': 'Previous portfolio',
}

export function useLang() {
  const lang = setting.use()
  return {
    lang,
    t: <T,>(es: T, en: T) => (lang === 'es' ? es : en),
    nameOf: (name: string) => (lang === 'es' ? name : (englishNames[name] ?? name)),
  }
}
