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
  category?: 'ai' | 'backend' | 'fullstack'
}
