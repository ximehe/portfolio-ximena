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
    description: 'Dos años de trabajo con datos, en proyectos para Mercado Libre.',
  },
  {
    when: 'Hoy',
    title: 'Desarrollo web',
    place: 'Proyectos propios y clientes',
    description: 'Hago sitios como el de Magnolias y sigo creciendo como desarrolladora.',
  },
]
