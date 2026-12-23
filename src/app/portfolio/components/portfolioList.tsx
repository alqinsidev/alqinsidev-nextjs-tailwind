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

  const useHybridLayout = filter === 'all' && filtered.length > 2
  const featuredProjects = useHybridLayout ? filtered.slice(0, 2) : filtered
  const archiveProjects = useHybridLayout ? filtered.slice(2) : []

  return (
    <div>
      <div
        className='mb-10 flex flex-wrap gap-2.5 md:mb-12'
        role='group'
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
              aria-pressed={active}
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
        <>
          <div className='flex flex-col gap-8 lg:gap-10'>
            {featuredProjects.map((project: Project) => (
              <ProjectCard
                project={project}
                variant='featured'
                key={project.name}
              />
            ))}
          </div>

          {archiveProjects.length > 0 && (
            <>
              <div className='mb-8 mt-14 flex items-center gap-4 md:mb-10 md:mt-16'>
                <h2 className='shrink-0 text-xs font-bold uppercase tracking-widest text-gray-500'>
                  More Shipped Systems
                </h2>
                <div className='h-px flex-1 bg-gray-200/80' aria-hidden />
                <span className='shrink-0 font-mono text-xs font-medium text-gray-400'>
                  {archiveProjects.length} projects
                </span>
              </div>

              <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8'>
                {archiveProjects.map((project: Project) => (
                  <ProjectCard
                    project={project}
                    variant='compact'
                    key={project.name}
                  />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  )
}
