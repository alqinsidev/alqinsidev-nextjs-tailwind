import type { Project } from '@/domain/response'

export type FilterKey = 'all' | 'ai' | 'backend' | 'fullstack'

export const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Projects' },
  { key: 'ai', label: 'AI & LLM' },
  { key: 'backend', label: 'Backend & Scale' },
  { key: 'fullstack', label: 'Full-Stack & Mobile' },
]

export function matchesFilter(project: Project, filter: FilterKey): boolean {
  if (filter === 'all') return true
  return (project.category ?? 'backend') === filter
}

export function countByFilter(
  projects: Project[],
  filter: FilterKey
): number {
  return projects.filter((project) => matchesFilter(project, filter)).length
}
