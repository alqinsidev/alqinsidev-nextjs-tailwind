'use client'
import Link from 'next/link'
import {
  FaArrowRight,
  FaBrain,
  FaCode,
  FaCubes,
  FaDatabase,
  FaDiagramProject,
  FaFlask,
  FaGraduationCap,
  FaMicrochip,
  FaServer,
} from 'react-icons/fa6'
import { motion } from 'framer-motion'
import SkillTile from '@/components/ui/SkillTile'
import Journey, { Milestone } from '@/components/ui/Journey'
import ThinkingFlow from '@/components/about/ThinkingFlow'

const skills = [
  {
    name: 'AI & Agent Systems',
    category: 'AI Engineering',
    detail: 'Bedrock · LangGraph · Langfuse',
    icon: <FaBrain />,
  },
  {
    name: 'Workflow Automation',
    category: 'Orchestration',
    detail: 'n8n · FastAPI · Transcribe',
    icon: <FaDiagramProject />,
  },
  {
    name: 'Backend & Systems',
    category: 'Languages & APIs',
    detail: 'Go · Python · Rust · GraphQL',
    icon: <FaServer />,
  },
  {
    name: 'Full-Stack Web',
    category: 'Web & Runtimes',
    detail: 'TS · Next.js · Nuxt · Bun',
    icon: <FaCode />,
  },
  {
    name: 'Streaming & Search',
    category: 'Data at Scale',
    detail: 'Debezium · Redpanda · Redis · ES',
    icon: <FaDatabase />,
  },
  {
    name: 'Cloud & Infra',
    category: 'Platform & IaC',
    detail: 'AWS · GCP · K3s · OpenTofu',
    icon: <FaCubes />,
  },
]

const milestones: Milestone[] = [
  {
    year: '2017 – 2018',
    title: 'Research Assistant',
    note: 'STEI Telematics Lab. Built telematics systems and IoT telemetry pipelines.',
    icon: <FaFlask />,
    status: 'done',
  },
  {
    year: '2018',
    title: 'Electrical Engineering, B.Eng',
    note: 'UIN Sunan Gunung Djati, GPA 3.68/4.0. Focus: telematics & IoT.',
    icon: <FaGraduationCap />,
    status: 'done',
  },
  {
    year: '2019 – 2023',
    title: 'Full-Stack / IoT Engineer & Tech Lead',
    note: 'Built ERP, IoT automation, and 7+ production apps; led a team of 5 engineers.',
    icon: <FaMicrochip />,
    status: 'done',
  },
  {
    year: '2023 – 2026',
    title: 'Backend & AI Engineer',
    note: 'Engineered event-driven microservices serving 2M+ users (17K req/min) and RAG AI orchestration.',
    icon: <FaServer />,
    status: 'done',
  },
  {
    year: '2026',
    title: 'Senior Full-Stack AI Engineer',
    note: 'Built SteveAI for Padua Solutions (Australia) turning live advisory meetings into compliance reports, and national-scale CDC data pipelines handling 600K+ daily events.',
    icon: <FaBrain />,
    status: 'current',
  },
]

const stats = [
  { value: '600K+', label: 'daily CDC events' },
  { value: '2M+', label: 'users served' },
  { value: '17K', label: 'req/min peak' },
  { value: '7+', label: 'apps shipped' },
]

const AboutPage = () => {
  return (
    <main className='flex w-full flex-col pt-20'>
      {/* Intro Band */}
      <section className='border-b border-yellow-200/70 bg-yellow-50/70'>
        <div className='mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24'>
          <motion.div
            initial={{ opacity: 0.9, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className='mx-auto flex max-w-2xl flex-col items-center text-center'
          >
            <span className='inline-block rounded-full bg-yellow-100 px-3.5 py-1 text-xs font-bold tracking-wide text-yellow-800'>
              Senior Full-Stack AI Engineer
            </span>
            <h1 className='mt-5 text-3xl font-extrabold tracking-tight text-gray-900 md:text-5xl'>
              Padlan Alqinsi
            </h1>
            <p className='mt-6 text-base leading-relaxed text-gray-600'>
              I turn manual work into software that ships. In 2026 I built
              SteveAI for an Australian financial advisory platform (turning
              live meetings into compliance-ready reports on AWS Bedrock) and
              real-time CDC data pipelines handling 600K+ daily events for a
              nationwide public-sector data platform.
            </p>
            <p className='mt-4 text-base leading-relaxed text-gray-600'>
              Before this, I built Go microservices serving millions of users,
              shipped a LangGraph AI assistant for government data, led a
              5-engineer team across 7+ apps, and started out in IoT telemetry.
            </p>

            <div className='mt-8 grid grid-cols-2 gap-x-6 gap-y-2.5 text-xs font-semibold text-gray-500 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-4'>
              {stats.map((item, idx) => (
                <span
                  key={item.label}
                  className='inline-flex items-center justify-center'
                >
                  {idx > 0 && (
                    <span
                      className='mr-4 hidden text-gray-300 sm:inline'
                      aria-hidden
                    >
                      /
                    </span>
                  )}
                  <span className='font-mono font-bold text-sky-700'>
                    {item.value}
                  </span>
                  <span className='ml-1.5'>{item.label}</span>
                </span>
              ))}
            </div>

            <div className='mt-8'>
              <Link
                href='/portfolio'
                className='pill-btn pill-btn-primary px-6 py-3.5'
              >
                Explore Projects
                <FaArrowRight size={12} aria-hidden />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How I Think Band */}
      <section className='border-b border-gray-200/80 bg-white'>
        <div className='mx-auto max-w-6xl px-6 py-20 md:px-8 md:py-28'>
          <div className='max-w-2xl'>
            <p className='text-xs font-bold uppercase tracking-widest text-sky-600'>
              Mindset
            </p>
            <h2 className='mt-3 text-2xl font-extrabold tracking-tight text-gray-900 md:text-3xl'>
              How I Think
            </h2>
            <p className='mt-3 text-base leading-relaxed text-gray-600'>
              Automation has always been how I approach engineering. Map the
              flow first, cut out the repetitive steps, and hand the
              judgment-heavy parts to an LLM.
            </p>
            <p className='mt-3 text-base font-semibold leading-relaxed text-gray-900'>
              If a role is just a repeatable loop, this is how it gets replaced.
            </p>
          </div>

          <ThinkingFlow />

          <figure className='mt-14 max-w-2xl border-l-4 border-sky-500 pl-6'>
            <p className='font-mono text-[11px] font-bold uppercase tracking-widest text-gray-500'>
              Rule I Work By
            </p>
            <blockquote className='mt-2 text-xl font-extrabold tracking-tight text-gray-900 md:text-2xl'>
              &ldquo;Don&apos;t let AI ship things you don&apos;t
              understand.&rdquo;
            </blockquote>
            <figcaption className='mt-3 text-sm leading-relaxed text-gray-600 md:text-base'>
              Knowing the fundamentals and how things actually work still
              matters. Own the architecture and the hard decisions, and use AI
              for leverage, not to think for you. The moment you stop reading
              and mastering what you ship, you become replaceable too.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Tools & Stack Band */}
      <section className='border-b border-yellow-200/70 bg-yellow-50/70'>
        <div className='mx-auto max-w-6xl px-6 py-20 md:px-8 md:py-28'>
          <div className='max-w-2xl'>
            <p className='text-xs font-bold uppercase tracking-widest text-yellow-700'>
              Tools
            </p>
            <h2 className='mt-3 text-2xl font-extrabold tracking-tight text-gray-900 md:text-3xl'>
              Tools I Ship With
            </h2>
            <p className='mt-3 text-base leading-relaxed text-gray-600'>
              In the LLM era, syntax isn&apos;t the bottleneck. Fundamentals
              are. I pick whatever tool fits the problem, across languages,
              runtimes, and infra.
            </p>
          </div>
          <div className='mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6'>
            {skills.map((skill) => (
              <SkillTile key={skill.name} {...skill} />
            ))}
          </div>
        </div>
      </section>

      {/* Journey Band */}
      <section className='border-b border-sky-200/70 bg-sky-50/60'>
        <div className='mx-auto max-w-6xl px-6 py-20 md:px-8 md:py-28'>
          <div className='mb-12 max-w-xl'>
            <p className='text-xs font-bold uppercase tracking-widest text-sky-600'>
              Background
            </p>
            <h2 className='mt-3 text-2xl font-extrabold tracking-tight text-gray-900 md:text-3xl'>
              Experience
            </h2>
          </div>
          <Journey milestones={milestones} />
        </div>
      </section>
    </main>
  )
}

export default AboutPage
