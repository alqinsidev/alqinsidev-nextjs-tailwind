'use client'

import { useState } from 'react'
import { Project } from '@/domain/response'
import ProjectCard from './projectCard'

type FilterKey = 'all' | 'ai' | 'backend' | 'fullstack'

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Projects' },
  { key: 'ai', label: 'AI & LLM' },
  { key: 'backend', label: 'Backend & Scale' },
  { key: 'fullstack', label: 'Full-Stack & Mobile' },
]

export default function PortfolioList({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<FilterKey>('all')

  const filtered =
    filter === 'all'
      ? projects
      : projects.filter((p) => (p.category ?? 'backend') === filter)

  return (
    <div>
      <div
        className='mb-10 flex flex-wrap gap-2.5 md:mb-12'
        role='tablist'
        aria-label='Filter projects by focus area'
      >
        {FILTERS.map((item) => {
          const active = filter === item.key
          const count =
            item.key === 'all'
              ? projects.length
              : projects.filter((p) => (p.category ?? 'backend') === item.key)
                  .length
          return (
            <button
              key={item.key}
              type='button'
              role='tab'
              aria-selected={active}
              onClick={() => setFilter(item.key)}
              className={`pill-btn px-4 py-2 ${
                active ? 'pill-btn-primary' : 'pill-btn-neutral'
              }`}
            >
              {item.label}
              <span
                className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                  active
                    ? 'bg-sky-600/80 text-white'
                    : 'bg-gray-100 text-gray-500'
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {filtered.length === 0 ? (
        <div className='rounded-3xl border border-gray-200 bg-gray-50 p-12 text-center'>
          <p className='text-sm font-semibold text-gray-600'>
            No projects found in this category right now.
          </p>
        </div>
      ) : (
        <div className='flex flex-col gap-8 lg:gap-10'>
          {filtered.map((project: Project) => (
            <ProjectCard project={project} key={project.name} />
          ))}
        </div>
      )}
    </div>
  )
}
