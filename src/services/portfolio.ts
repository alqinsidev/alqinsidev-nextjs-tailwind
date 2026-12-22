import { Project } from '@/domain/response'
import { LINKS } from '@/lib/links'

const AI_TAGS = new Set([
  'ai',
  'llm',
  'langchain',
  'langgraph',
  'rag',
  'agents',
  'gemini',
])

const FULLSTACK_TAGS = new Set([
  'fullstack',
  'full-stack',
  'next.js',
  'react',
  'react-native',
  'react native',
  'mobile',
  'typescript',
])

const TAG_LABELS: Record<string, string> = {
  ai: 'AI',
  llm: 'LLM',
  langchain: 'LangChain',
  langgraph: 'LangGraph',
  rag: 'RAG',
  python: 'Python',
  golang: 'Golang',
  backend: 'Backend',
  microservice: 'Microservices',
  microservices: 'Microservices',
  'clean architecture': 'Clean Architecture',
  redis: 'Redis',
  'event-driven': 'Event-Driven',
  integration: 'Integration',
  'super-app': 'Super-App',
  'government-services': 'GovTech',
  mobile: 'Mobile',
  'react-native': 'React Native',
  expressjs: 'Express.js',
  'next.js': 'Next.js',
  typescript: 'TypeScript',
  'full-stack': 'Full-Stack',
  'llm streaming': 'LLM Streaming',
}

export function slugifyProject(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function normalizeTag(tag: string): string {
  const key = tag.trim().toLowerCase()
  if (TAG_LABELS[key]) return TAG_LABELS[key]
  return tag.trim()
}

const FLAGSHIP_PROJECTS: Project[] = [
  {
    slug: slugifyProject('MAVIS AI'),
    name: 'MAVIS AI',
    summary:
      'A live Gemini-powered assistant that answers questions about my experience, tech stack, and projects in English or Bahasa Indonesia.',
    contribution:
      'Built the streaming SSE backend routes, grounded prompt context, and web chat interface.',
    tags: ['AI', 'Full-Stack', 'Next.js', 'TypeScript', 'LLM Streaming', 'RAG'],
    assets: [
      {
        name: 'MAVIS AI Interface Preview',
        type: 'image',
        uri: '/images/mavis-showcase.jpg',
      },
    ],
    demoUrl: LINKS.mavis,
    codeUrl: LINKS.goGeminiRepo,
    category: 'ai',
    detail: `## Overview
MAVIS AI is a live chat assistant at [mavis.alqinsidev.net](${LINKS.mavis}) where visitors can ask about my background and projects in English or Bahasa Indonesia.

## How It Works
- **Streaming responses:** Server-side API routes stream Gemini output over SSE so answers appear as they generate.
- **Grounded context:** Structured profile data and curated Q&A pairs keep replies anchored to real projects instead of generic answers.
- **Server-only secrets:** API keys and database URLs stay on the server; the browser talks only to Next.js route handlers.`,
  },
]

function normalizeCopy(text: string): string {
  return text
    .replace(/\bpick up queue sytem\b/gi, 'pickup queue system')
    .replace(/\bto handle for School which has a\b/gi, 'for a school with a')
    .replace(
      /\bThe application connect the parents of student,\s*teacher, and also other staff\b/gi,
      'The app connects parents, teachers, and school staff'
    )
    .replace(
      /\bHandling a pickup request from the parents and a Real-time notification feature based on realtime even drived by user\b/gi,
      'Handling parent pickup requests with real-time event-driven notifications.'
    )
    .replace(
      /\bBecome a project Tech Lead, supporting mobile team and also backend team technical aspect\b/gi,
      'Project Tech Lead overseeing technical architecture and execution across both mobile and backend teams.'
    )
    .replace(/,\s*,+/g, ',')
}

export function inferProjectCategory(
  project: Project
): 'ai' | 'backend' | 'fullstack' {
  if (project.category) return project.category
  const lowerTags = (project.tags || []).map((t) => t.toLowerCase())
  if (lowerTags.some((t) => AI_TAGS.has(t))) return 'ai'
  if (lowerTags.some((t) => FULLSTACK_TAGS.has(t))) return 'fullstack'
  return 'backend'
}

export async function getPortfolioProjects(): Promise<Project[]> {
  let remoteProjects: Project[] = []

  const dbUrl = process.env.REALTIME_DB_URL
  if (dbUrl) {
    try {
      const res = await fetch(`${dbUrl}/portfolio.json`, {
        next: { revalidate: 300 },
      })
      if (res.ok) {
        const data = await res.json()
        if (Array.isArray(data)) {
          remoteProjects = data
            .filter(Boolean)
            .map((p: Project) => ({
              ...p,
              slug: slugifyProject(p.name || 'project'),
              assets: Array.isArray(p.assets) ? p.assets : [],
              tags: Array.isArray(p.tags) ? p.tags.map(normalizeTag) : [],
              summary: normalizeCopy(p.summary || ''),
              contribution: normalizeCopy(p.contribution || ''),
              category: inferProjectCategory(p),
            }))
        }
      }
    } catch (error) {
      console.error('Error fetching portfolio projects:', error)
    }
  }

  const aiRemote = remoteProjects.filter((p) => inferProjectCategory(p) === 'ai')
  const nonAiRemote = remoteProjects.filter(
    (p) => inferProjectCategory(p) !== 'ai'
  )

  return [...aiRemote, ...FLAGSHIP_PROJECTS, ...nonAiRemote]
}
