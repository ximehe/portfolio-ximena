export interface SkillGroup {
  title: string
  skills: string[]
  /** Dónde se usaron: reemplaza a los niveles o porcentajes. */
  context: string
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
    context: 'Es lo que más uso: está en Magnolias, XIME.DEV y Weather App.',
  },
  {
    title: 'Datos y backend',
    skills: ['Supabase', 'SQL', 'APIs REST', 'Node.js', 'Excel'],
    context: 'Supabase en Magnolias, y dos años de trabajo con datos en Arbusta.',
  },
  {
    title: 'Programación',
    skills: ['C++', 'Orientación a objetos'],
    context: 'En la facultad, por ejemplo en Fing Ride Sharing.',
  },
  {
    title: 'Herramientas',
    skills: ['Git', 'GitHub', 'Vite', 'Vercel', 'VS Code'],
    context: 'Las de todos los días.',
  },
]
