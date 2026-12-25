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
import MavisHomeGuide from '@/components/home/MavisHomeGuide'
import { getPortfolioProjects, slugifyProject } from '@/services/portfolio'
import { LINKS } from '@/lib/links'

export const revalidate = 300

const stats = [
  {
    value: '600K+',
    label: 'Daily Events',
    detail: 'Real-time CDC streaming pipelines',
    explain: 'Debezium + Kafka + Redpanda Connect CDC streaming.',
  },
  {
    value: '2M+',
    label: 'Users',
    detail: 'Across public and enterprise apps',
    explain: 'National public-sector & enterprise apps in production.',
  },
  {
    value: '17K',
    label: 'Req / Min',
    detail: 'Peak API traffic handled',
    explain: 'Peak sustained API traffic with Go & Redis caching.',
  },
  {
    value: '7+',
    label: 'Apps Shipped',
    detail: 'Including leading a team of 5',
    explain: 'Shipped end-to-end — including leading a team of 5.',
  },
]

const pillars = [
  {
    title: 'AI & RAG Systems',
    icon: FaBrain,
    description:
      'AWS Bedrock (Claude), LangGraph workflows, and RAG retrieval. Built AI turning live advisory meetings into compliance-ready reports.',
    tags: ['Bedrock', 'LangGraph', 'RAG'],
    explain: 'AWS Bedrock (Claude), LangGraph workflows & pgvector RAG.',
  },
  {
    title: 'Backend Services',
    icon: FaServer,
    description:
      'Go and Python microservices with Redis caching and event queues, built for platforms with millions of users.',
    tags: ['Golang', 'Python', 'Redis'],
    explain: 'High-throughput Go & Python microservices with Redis.',
  },
  {
    title: 'Web & Mobile Apps',
    icon: FaCode,
    description:
      'TypeScript and Next.js interfaces with streaming responses, plus React Native apps shipped in production.',
    tags: ['TypeScript', 'Next.js', 'SSE UI'],
    explain: 'Next.js streaming UIs & production React Native apps.',
  },
]

export default async function Home() {
  const projects = await getPortfolioProjects()
  const featuredProjects = projects.slice(0, 3)

  return (
    <main className='relative flex w-full flex-col'>
      <MavisHomeGuide />
      <HomeHero />

      {/* Impact Metrics Strip */}
      <section className='border-b border-gray-200/80 bg-white'>
        <div className='mx-auto max-w-6xl px-6 py-12 md:px-8 md:py-16'>
          <div className='grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-gray-200/80'>
            {stats.map((item) => (
              <div
                key={item.label}
                data-mavis-explain={item.explain}
                data-mavis-action='thumbsup'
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
          <div className='flex items-center justify-between gap-8'>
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
            <span
              data-mavis-anchor='stack'
              aria-hidden
              className='pointer-events-none mr-4 hidden h-1 w-1 shrink-0 lg:block'
            />
          </div>

          <div className='mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8'>
            {pillars.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  data-mavis-explain={pillar.explain}
                  data-mavis-action='think'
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
              <div className='flex items-center gap-12 self-start md:self-auto'>
                <span
                  data-mavis-anchor='work'
                  aria-hidden
                  className='pointer-events-none hidden h-1 w-1 shrink-0 lg:block'
                />
                <Link
                  href='/portfolio'
                  data-mavis-explain='Filter all projects by AI, Backend, or Full-Stack.'
                  className='pill-btn pill-btn-secondary px-5 py-2.5'
                >
                  All Projects
                  <FaArrowRight size={11} aria-hidden />
                </Link>
              </div>
            </div>

            <div className='mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8'>
              {featuredProjects.map((project) => {
                const [leadTag, ...otherTags] = project.tags
                const demoHref = project.demoUrl
                const slug = project.slug || slugifyProject(project.name)
                return (
                  <article
                    key={project.name}
                    data-mavis-project={project.name}
                    data-mavis-project-summary={project.summary}
                    data-mavis-project-tag={leadTag ?? ''}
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
          <div className='relative flex flex-col items-start justify-between gap-8 rounded-3xl border border-b-4 border-sky-200 border-b-sky-300 bg-white p-8 md:flex-row md:items-center md:p-12 lg:p-14'>
            <span
              data-mavis-anchor='contact'
              aria-hidden
              className='pointer-events-none absolute -top-11 right-10 hidden h-1 w-1 lg:block'
            />
            <div className='max-w-xl'>
              <h2 className='text-2xl font-extrabold tracking-tight text-gray-900 md:text-3xl'>
                Let&apos;s work together.
              </h2>
              <p className='mt-3 text-base leading-relaxed text-gray-600'>
                If your team is building AI products or high-traffic web
                services, send an email or chat with my AI assistant (MAVIS).
              </p>
            </div>
            <div className='flex shrink-0 flex-wrap gap-3.5'>
              <a
                href={LINKS.email}
                data-mavis-explain='Send Padlan a direct email — he usually replies fast!'
                className='pill-btn pill-btn-primary px-6 py-3.5'
              >
                <FaEnvelope size={12} aria-hidden />
                Email Me
              </a>
              <a
                href={LINKS.mavis}
                target='_blank'
                rel='noopener noreferrer'
                data-mavis-explain='Open my full chat tab to ask anything about Padlan!'
                className='pill-btn pill-btn-secondary px-6 py-3.5'
              >
                <FaRobot size={13} aria-hidden />
                Ask MAVIS AI
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
