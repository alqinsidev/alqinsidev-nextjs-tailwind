import assert from 'node:assert/strict'
import { countByFilter, matchesFilter } from '../src/lib/portfolioFilters.ts'

const base = {
  assets: [],
  contribution: '',
  name: '',
  summary: '',
  detail: '',
}

const projects = [
  { ...base, name: 'AI One', category: 'ai' },
  { ...base, name: 'Backend One', category: 'backend' },
  { ...base, name: 'Backend Two' },
  { ...base, name: 'Fullstack One', category: 'fullstack' },
]

assert.equal(countByFilter(projects, 'all'), 4)
assert.equal(countByFilter(projects, 'ai'), 1)
assert.equal(countByFilter(projects, 'backend'), 2)
assert.equal(countByFilter(projects, 'fullstack'), 1)
assert.equal(matchesFilter(projects[2], 'backend'), true)
assert.equal(matchesFilter(projects[0], 'fullstack'), false)
console.log('portfolioFilters check passed')
