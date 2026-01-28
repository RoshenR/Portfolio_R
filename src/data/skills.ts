import { Skill } from '@/types'

export const skills: Skill[] = [
  // Frontend
  { name: 'React', icon: 'react', level: 95, category: 'frontend' },
  { name: 'Next.js', icon: 'nextjs', level: 90, category: 'frontend' },
  { name: 'TypeScript', icon: 'typescript', level: 90, category: 'frontend' },
  { name: 'Vue.js', icon: 'vue', level: 80, category: 'frontend' },
  { name: 'Tailwind CSS', icon: 'tailwind', level: 95, category: 'frontend' },
  { name: 'Framer Motion', icon: 'framer', level: 85, category: 'frontend' },

  // Backend
  { name: 'Node.js', icon: 'nodejs', level: 88, category: 'backend' },
  { name: 'Express', icon: 'express', level: 85, category: 'backend' },
  { name: 'PostgreSQL', icon: 'postgresql', level: 80, category: 'backend' },
  { name: 'MongoDB', icon: 'mongodb', level: 82, category: 'backend' },
  { name: 'Prisma', icon: 'prisma', level: 85, category: 'backend' },
  { name: 'GraphQL', icon: 'graphql', level: 75, category: 'backend' },

  // Tools
  { name: 'Git', icon: 'git', level: 90, category: 'tools' },
  { name: 'Docker', icon: 'docker', level: 75, category: 'tools' },
  { name: 'Figma', icon: 'figma', level: 80, category: 'tools' },
  { name: 'VS Code', icon: 'vscode', level: 95, category: 'tools' },
  { name: 'Vercel', icon: 'vercel', level: 90, category: 'tools' },
  { name: 'AWS', icon: 'aws', level: 70, category: 'tools' },

  // Soft Skills
  { name: 'Problem Solving', icon: 'brain', level: 90, category: 'soft' },
  { name: 'Communication', icon: 'chat', level: 85, category: 'soft' },
  { name: 'Teamwork', icon: 'team', level: 90, category: 'soft' },
  { name: 'Adaptability', icon: 'adapt', level: 88, category: 'soft' },
]
