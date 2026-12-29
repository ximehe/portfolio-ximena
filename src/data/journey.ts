import type { Text } from './lang'

export interface Milestone {
  when: Text
  title: Text
  place: Text
  description: Text
}

export const journey: Milestone[] = [
  {
    when: ['2020', '2020'],
    title: ['Ingeniería en Computación', 'Computer Engineering'],
    place: ['UdelaR, en curso', 'UdelaR, in progress'],
    description: [
      'Empecé la carrera: programación, matemática y fundamentos de computación.',
      'I started my degree: programming, mathematics and computing fundamentals.',
    ],
  },
  {
    when: ['2022', '2022'],
    title: ['Jóvenes a Programar', 'Jóvenes a Programar'],
    place: ['Plan Ceibal', 'Plan Ceibal'],
    description: [
      'Mi primer acercamiento práctico al desarrollo web y a crear proyectos propios.',
      'My first hands-on experience with web development and building my own projects.',
    ],
  },
  {
    when: ['2023 a 2025', '2023 to 2025'],
    title: ['Analista de datos', 'Data analyst'],
    place: ['Arbusta', 'Arbusta'],
    description: [
      'Experiencia profesional trabajando con datos y proyectos para Mercado Libre.',
      'Professional experience working with data and projects for Mercado Libre.',
    ],
  },
  {
    when: ['2026 (hoy)', '2026 (today)'],
    title: ['Desarrollo web', 'Web development'],
    place: ['Proyectos propios y clientes', 'Own projects and clients'],
    description: [
      'Trabajo freelance con XIME.DEV, mi marca: desarrollo y vendo soluciones digitales.',
      'I freelance with XIME.DEV, my own brand: I build and sell digital solutions.',
    ],
  },
]
