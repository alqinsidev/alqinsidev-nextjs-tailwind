import { LINKS } from './links'

// Portfolio data remains in Neon; this is only the verified stable navigation
// identity bridge to the 3D edition. Unknown projects do not show a dead link.
const PROJECT_IDS: Readonly<Record<string, string>> = Object.freeze({
  sapawarga: 'sapawarga',
  'jabar-executive-dashboard-ai-chatbot': 'jabar-ai',
  'national-scale-cdc-data-platform': 'national-cdc',
  'digdaya-nu-kepengurusan': 'digdaya',
  'lontara-makassar-super-apps': 'lontara',
  'steveai-padua-solutions-australia': 'steveai',
  'tzu-chi-school-pickup-system': 'tzu-chi',
  'mavis-ai': 'mavis',
})

export function landProjectLink(slug: string): string | null {
  if (!Object.hasOwn(PROJECT_IDS, slug)) return null
  const url = new URL(LINKS.land)
  url.searchParams.set('project', PROJECT_IDS[slug])
  return url.href
}
