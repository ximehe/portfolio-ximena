import { type Project, projects } from './projects'

export interface SkillGroup {
  title: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    title: 'Datos y backend',
    skills: ['Supabase', 'SQL', 'APIs REST', 'Node.js', 'Excel'],
  },
  {
    title: 'Programación',
    skills: ['C++', 'Orientación a objetos'],
  },
  {
    title: 'Herramientas',
    skills: ['Git', 'GitHub', 'Vite', 'Vercel', 'VS Code'],
  },
]

/** Proyectos donde se usó cada herramienta, deducidos de los datos de cada proyecto. */
export function projectsWith(skill: string): Project[] {
  return projects.filter((project) => {
    if (skill === 'Git') return Boolean(project.repository)
    if (skill === 'GitHub') return project.repository?.includes('github.com')
    if (skill === 'Vercel') return project.demo?.includes('vercel.app')
    if (skill === 'Orientación a objetos') return project.technologies.includes('POO')
    if (skill === 'APIs REST') return project.technologies.includes('Open-Meteo API')
    return project.technologies.includes(skill)
  })
}
