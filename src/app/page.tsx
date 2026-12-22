import Link from 'next/link'
import {
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaBrain,
  FaCode,
  FaEnvelope,
  FaRobot,
  FaServer,
} from 'react-icons/fa6'
import HomeHero from '@/components/home/HomeHero'
import { getPortfolioProjects, slugifyProject } from '@/services/portfolio'
import { LINKS } from '@/lib/links'

const stats = [
  {
    value: '2M+',
    label: 'Users',
    detail: 'Across public and enterprise apps',
  },
  {
    value: '17K',
    label: 'Req / Min',
    detail: 'Peak API traffic handled',
  },
  {
    value: '7+',
    label: 'Apps Shipped',
    detail: 'Including leading a team of 5',
  },
  {
    value: '8+ yrs',
    label: 'Experience',
    detail: 'IoT, Go backends, and AI',
  },
]

const pillars = [
  {
    title: 'AI & RAG Systems',
    icon: FaBrain,
    description:
      'LangGraph workflows, RAG retrieval, and structured extraction. Currently building AI that turns live conversations into compliance-ready documents.',
    tags: ['LangGraph', 'RAG', 'LLMs'],
  },
  {
    title: 'Backend Services',
    icon: FaServer,
    description:
      'Go and Python microservices with Redis caching and event queues, built for platforms with millions of users.',
    tags: ['Golang', 'Python', 'Redis'],
  },
  {
    title: 'Web & Mobile Apps',
    icon: FaCode,
    description:
      'TypeScript and Next.js interfaces with streaming responses, plus React Native apps shipped in production.',
    tags: ['TypeScript', 'Next.js', 'SSE UI'],
  },
]

export default async function Home() {
  const projects = await getPortfolioProjects()
  const featuredProjects = projects.slice(0, 3)

  return (
    <main className='flex w-full flex-col'>
      <HomeHero />

      {/* Impact Metrics Strip */}
      <section className='border-b border-gray-200/80 bg-white'>
        <div className='mx-auto max-w-6xl px-6 py-12 md:px-8 md:py-16'>
          <div className='grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-gray-200/80'>
            {stats.map((item) => (
              <div
                key={item.label}
                className='lg:px-8 lg:first:pl-0 lg:last:pr-0'
              >
                <div className='font-mono text-3xl font-bold tracking-tight text-sky-600 md:text-4xl'>
                  {item.value}
                </div>
                <div className='mt-2 text-sm font-bold text-gray-900'>
                  {item.label}
                </div>
                <p className='mt-1 text-xs leading-relaxed text-gray-500'>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className='border-b border-yellow-200/70 bg-yellow-50/70'>
        <div className='mx-auto max-w-6xl px-6 py-20 md:px-8 md:py-28'>
          <div className='max-w-2xl'>
            <p className='text-xs font-bold uppercase tracking-widest text-yellow-700'>
              What I Do
            </p>
            <h2 className='mt-3 text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl'>
              Across the Stack
            </h2>
            <p className='mt-4 text-base leading-relaxed text-gray-600'>
              I write the backend, wire up the LLM pipeline, and build the
              frontend users interact with.
            </p>
          </div>

          <div className='mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8'>
            {pillars.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className='tactile-card flex flex-col justify-between rounded-3xl border border-b-4 border-yellow-200/90 border-b-yellow-300 bg-white p-7 lg:p-8'
                >
                  <div>
                    <div className='flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-lg text-sky-600'>
                      <Icon aria-hidden />
                    </div>
                    <h3 className='mt-6 text-lg font-extrabold text-gray-900'>
                      {pillar.title}
                    </h3>
                    <p className='mt-3 text-sm leading-relaxed text-gray-600'>
                      {pillar.description}
                    </p>
                  </div>

                  <div className='mt-6 flex flex-wrap gap-2'>
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className='rounded-lg bg-sky-50/90 px-2.5 py-1 font-mono text-xs font-medium text-sky-700'
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Work Preview */}
      {featuredProjects.length > 0 && (
        <section className='border-b border-gray-200/80 bg-white'>
          <div className='mx-auto max-w-6xl px-6 py-20 md:px-8 md:py-28'>
            <div className='flex flex-col justify-between gap-5 md:flex-row md:items-end'>
              <div className='max-w-xl'>
                <p className='text-xs font-bold uppercase tracking-widest text-sky-600'>
                  Projects
                </p>
                <h2 className='mt-3 text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl'>
                  Recent Work
                </h2>
              </div>
              <Link
                href='/portfolio'
                className='tactile-press inline-flex items-center gap-2 self-start rounded-2xl border-2 border-b-4 border-sky-200 border-b-sky-300 bg-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-sky-700 hover:bg-sky-50 md:self-auto'
              >
                All Projects
                <FaArrowRight size={11} aria-hidden />
              </Link>
            </div>

            <div className='mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8'>
              {featuredProjects.map((project) => {
                const [leadTag, ...otherTags] = project.tags
                const demoHref = project.demoUrl ?? project.url ?? project.link
                const slug = project.slug || slugifyProject(project.name)
                return (
                  <article
                    key={project.name}
                    className='tactile-card flex flex-col justify-between rounded-3xl border border-b-4 border-gray-200 border-b-gray-300 bg-white p-7 hover:border-sky-300 hover:border-b-sky-400 lg:p-8'
                  >
                    <div>
                      {leadTag && (
                        <span className='inline-block rounded-lg bg-yellow-100 px-2.5 py-1 text-xs font-bold text-yellow-800'>
                          {leadTag}
                        </span>
                      )}
                      <h3 className='mt-4 text-lg font-extrabold leading-snug text-gray-900'>
                        {project.name}
                      </h3>
                      <p className='mt-3 line-clamp-3 text-sm leading-relaxed text-gray-600'>
                        {project.summary}
                      </p>
                    </div>

                    <div className='mt-7'>
                      <div className='flex flex-wrap gap-2'>
                        {otherTags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className='rounded-lg bg-gray-100/90 px-2.5 py-1 font-mono text-xs font-medium text-gray-600'
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className='mt-6 flex items-center justify-between gap-4 border-t border-gray-100 pt-5'>
                        <Link
                          href={`/portfolio#${slug}`}
                          className='inline-flex items-center gap-1.5 text-sm font-bold text-sky-600 transition-colors hover:text-sky-700'
                        >
                          Details
                          <FaArrowRight size={11} aria-hidden />
                        </Link>
                        {demoHref && (
                          <a
                            href={demoHref}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 transition-colors hover:text-gray-800'
                          >
                            Live Demo
                            <FaArrowUpRightFromSquare size={10} aria-hidden />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* Contact Band */}
      <section className='border-b border-sky-200/70 bg-sky-50/70'>
        <div className='mx-auto max-w-6xl px-6 py-20 md:px-8 md:py-28'>
          <div className='flex flex-col items-start justify-between gap-8 rounded-3xl border border-b-4 border-sky-200 border-b-sky-300 bg-white p-8 md:flex-row md:items-center md:p-12 lg:p-14'>
            <div className='max-w-xl'>
              <h2 className='text-2xl font-extrabold tracking-tight text-gray-900 md:text-3xl'>
                Let&apos;s work together.
              </h2>
              <p className='mt-3 text-base leading-relaxed text-gray-600'>
                If your team is building AI products or high-traffic web
                services, send an email or ask MAVIS about my work.
              </p>
            </div>
            <div className='flex shrink-0 flex-wrap gap-3.5'>
              <a
                href={LINKS.email}
                className='tactile-press inline-flex items-center gap-2 rounded-2xl border-2 border-b-4 border-sky-600 border-b-sky-700 bg-sky-500 px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-sky-400'
              >
                <FaEnvelope size={13} aria-hidden />
                Email Me
              </a>
              <a
                href={LINKS.mavis}
                target='_blank'
                rel='noopener noreferrer'
                className='tactile-press inline-flex items-center gap-2 rounded-2xl border-2 border-b-4 border-yellow-500 border-b-yellow-600 bg-yellow-400 px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-gray-800 hover:bg-yellow-300'
              >
                <FaRobot size={14} aria-hidden />
                Ask MAVIS
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
