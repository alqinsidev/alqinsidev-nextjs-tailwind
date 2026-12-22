export interface Asset {
  name: string
  type: string
  uri: string
}

export interface Project {
  slug?: string
  assets: Asset[]
  contribution: string
  name: string
  summary: string
  tags: string[]
  detail: string
  demoUrl?: string
  codeUrl?: string
  url?: string
  link?: string
  repo?: string
  github?: string
  category?: 'ai' | 'backend' | 'fullstack'
}
