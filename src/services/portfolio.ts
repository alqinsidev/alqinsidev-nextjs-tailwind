import { neon } from '@neondatabase/serverless'
import { Asset, Project } from '@/domain/response'

interface PortfolioProjectRow {
  slug: string
  name: string
  summary: string
  contribution: string
  detail: string
  category: 'ai' | 'backend' | 'fullstack' | null
  tags: string[] | null
  assets: Asset[] | null
  demo_url: string | null
  code_url: string | null
}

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
  const dbUrl = process.env.DATABASE_URL
  if (!dbUrl) {
    console.error('DATABASE_URL is not set')
    return []
  }

  try {
    const sql = neon(dbUrl)
    const rows = (await sql`
      SELECT
        slug,
        name,
        summary,
        contribution,
        detail,
        category,
        tags,
        assets,
        demo_url,
        code_url
      FROM portfolio_projects
      WHERE published = true
      ORDER BY sort_order ASC, id ASC
    `) as PortfolioProjectRow[]

    return rows.map((row) => {
      const project: Project = {
        slug: row.slug || slugifyProject(row.name || 'project'),
        name: row.name || 'Untitled Project',
        summary: row.summary || '',
        contribution: row.contribution || '',
        detail: row.detail || '',
        tags: Array.isArray(row.tags) ? row.tags : [],
        assets: Array.isArray(row.assets) ? row.assets : [],
        ...(row.demo_url ? { demoUrl: row.demo_url } : {}),
        ...(row.code_url ? { codeUrl: row.code_url } : {}),
        ...(row.category ? { category: row.category } : {}),
      }

      return {
        ...project,
        category: inferProjectCategory(project),
      }
    })
  } catch (error) {
    console.error('Error fetching portfolio projects:', error)
    return []
  }
}
