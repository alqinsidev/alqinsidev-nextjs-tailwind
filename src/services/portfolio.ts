import { Project } from '@/domain/response'

const AI_KEYWORDS = [
  'llm',
  'langchain',
  'langgraph',
  'rag',
  'agent',
  'gemini',
  'bedrock',
  'claude',
]

const FULLSTACK_KEYWORDS = [
  'fullstack',
  'full-stack',
  'next.js',
  'react',
  'mobile',
  'typescript',
]

export function slugifyProject(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function inferProjectCategory(
  project: Project
): 'ai' | 'backend' | 'fullstack' {
  if (project.category) return project.category
  const lowerTags = (project.tags || []).map((t) => t.toLowerCase())
  if (
    lowerTags.some(
      (t) => /\bai\b/.test(t) || AI_KEYWORDS.some((kw) => t.includes(kw))
    )
  ) {
    return 'ai'
  }
  if (lowerTags.some((t) => FULLSTACK_KEYWORDS.some((kw) => t.includes(kw)))) {
    return 'fullstack'
  }
  return 'backend'
}

export async function getPortfolioProjects(): Promise<Project[]> {
  const dbUrl = process.env.REALTIME_DB_URL
  if (!dbUrl) return []

  try {
    const res = await fetch(`${dbUrl}/portfolio.json`, {
      next: { revalidate: 300 },
    })
    if (!res.ok) return []

    const data = await res.json()
    if (!Array.isArray(data)) return []

    return data.filter(Boolean).map((p: Project) => ({
      ...p,
      name: p.name || 'Untitled Project',
      slug: p.slug || slugifyProject(p.name || 'project'),
      assets: Array.isArray(p.assets) ? p.assets : [],
      tags: Array.isArray(p.tags) ? p.tags : [],
      summary: p.summary || '',
      contribution: p.contribution || '',
      detail: p.detail || '',
      category: inferProjectCategory(p),
    }))
  } catch (error) {
    console.error('Error fetching portfolio projects:', error)
    return []
  }
}
