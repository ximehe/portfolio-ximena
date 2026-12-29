export interface Milestone {
  when: string
  title: string
  place: string
  description: string
}

export const journey: Milestone[] = [
  {
    when: '2020',
    title: 'Ingeniería en Computación',
    place: 'UdelaR, en curso',
    description: 'Empecé la carrera: programación, matemática y fundamentos de computación.',
  },
  {
    when: '2022',
    title: 'Jóvenes a Programar',
    place: 'Plan Ceibal',
    description: 'Mi primer acercamiento práctico al desarrollo web y a crear proyectos propios.',
  },
  {
    when: '2023 a 2025',
    title: 'Analista de datos',
    place: 'Arbusta',
    description: 'Experiencia profesional trabajando con datos y proyectos para Mercado Libre.',
  },
  {
    when: '2026 (hoy)',
    title: 'Desarrollo web',
    place: 'Proyectos propios y clientes',
    description: 'Trabajo freelance con XIME.DEV, mi marca: desarrollo y vendo soluciones digitales.',
  },
]
