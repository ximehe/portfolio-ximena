import type { Text } from './lang'
import { type Project, projects } from './projects'

export interface SkillGroup {
  title: Text
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: ['Frontend', 'Frontend'],
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap', 'Leaflet'],
  },
  {
    title: ['Datos y backend', 'Data and backend'],
    skills: ['Supabase', 'SQL', 'APIs REST', 'Node.js', 'Excel'],
  },
  {
    title: ['Programación', 'Programming'],
    skills: ['C++', 'Orientación a objetos'],
  },
  {
    title: ['Herramientas', 'Tools'],
    skills: ['Git', 'GitHub', 'GitLab', 'Vite', 'Vercel', 'VS Code'],
  },
]

/** Cuántas herramientas van por fila para que todo entre en tres filas del tablero. */
export function boardColumns(groups = skillGroups): number {
  for (let columns = 7; ; columns++) {
    let rows = 1
    let used = 0
    for (const { skills } of groups) {
      if (used && used + skills.length > columns) {
        rows++
        used = 0
      }
      rows += Math.ceil(skills.length / columns) - 1
      used += skills.length
    }
    if (rows <= 3) return columns
  }
}

/** Filas de chapitas en el celular, donde entran cinco por fila. */
export const boardRows = (groups = skillGroups) =>
  groups.reduce((rows, { skills }) => rows + Math.ceil(skills.length / 5), 0)

/** Proyectos donde se usó cada herramienta, deducidos de los datos de cada proyecto. */
export function projectsWith(skill: string): Project[] {
  return projects.filter((project) => {
    if (skill === 'Git') return Boolean(project.repository)
    if (skill === 'GitHub') return project.repository?.includes('github.com')
    // Todos los sitios publicados están en Vercel, también los que tienen dominio propio.
    if (skill === 'Vercel') return Boolean(project.demo)
    if (skill === 'Orientación a objetos') return project.technologies.includes('POO')
    if (skill === 'APIs REST') return project.technologies.some((name) => /\bAPI\b/.test(name))
    return project.technologies.includes(skill)
  })
}
