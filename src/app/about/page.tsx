'use client'
import Link from 'next/link'
import {
  FaArrowRight,
  FaBrain,
  FaCode,
  FaCubes,
  FaDatabase,
  FaFlask,
  FaGraduationCap,
  FaMicrochip,
  FaPython,
  FaServer,
} from 'react-icons/fa6'
import { motion } from 'framer-motion'
import SkillTile from '@/components/ui/SkillTile'
import Journey, { Milestone } from '@/components/ui/Journey'

const skills = [
  {
    name: 'LLM, RAG & AI Agents',
    category: 'AI Engineering',
    detail: 'LangGraph · LangChain · RAG',
    icon: <FaBrain />,
  },
  {
    name: 'TypeScript & Next.js',
    category: 'Full-Stack Web',
    detail: 'React · App Router · SSE UI',
    icon: <FaCode />,
  },
  {
    name: 'Golang Microservices',
    category: 'High-Scale Backend',
    detail: 'Clean Arch · High-RPM APIs',
    icon: <FaServer />,
  },
  {
    name: 'Python & AI Pipelines',
    category: 'AI & Automation',
    detail: 'Orchestration · Extraction',
    icon: <FaPython />,
  },
  {
    name: 'Redis & Event-Driven',
    category: 'Data & Scale',
    detail: 'Caching · Queues · Integration',
    icon: <FaDatabase />,
  },
  {
    name: 'Docker & Kubernetes',
    category: 'Infrastructure',
    detail: 'Containers · Cloud Deploys',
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
    note: 'Building AI systems that turn live conversations into structured, compliance-ready documents.',
    icon: <FaBrain />,
    status: 'current',
  },
]

const stats = [
  { value: '2M+', label: 'users served' },
  { value: '17K', label: 'req/min peak' },
  { value: '7+', label: 'apps shipped' },
  { value: '5', label: 'engineers led' },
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
              Full-Stack AI Engineer
            </span>
            <h1 className='mt-5 text-3xl font-extrabold tracking-tight text-gray-900 md:text-5xl'>
              Padlan Alqinsi
            </h1>
            <p className='mt-6 text-base leading-relaxed text-gray-600'>
              I turn manual work into software that ships. Right now I build AI
              that converts live conversations into compliance-ready documents,
              with no note-taking in between.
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

      {/* Core Stack Band */}
      <section className='border-b border-gray-200/80 bg-white'>
        <div className='mx-auto max-w-6xl px-6 py-20 md:px-8 md:py-28'>
          <div className='max-w-xl'>
            <p className='text-xs font-bold uppercase tracking-widest text-sky-600'>
              Tools
            </p>
            <h2 className='mt-3 text-2xl font-extrabold tracking-tight text-gray-900 md:text-3xl'>
              Core Stack
            </h2>
          </div>
          <div className='mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6'>
            {skills.map((skill) => (
              <SkillTile key={skill.name} {...skill} />
            ))}
          </div>

          <figure className='mt-14 max-w-2xl border-l-4 border-sky-500 pl-6'>
            <p className='font-mono text-[11px] font-bold uppercase tracking-widest text-gray-400'>
              Rule I Work By
            </p>
            <blockquote className='mt-2 text-xl font-extrabold tracking-tight text-gray-900 md:text-2xl'>
              &ldquo;Don&apos;t let AI ship things you don&apos;t
              understand.&rdquo;
            </blockquote>
          </figure>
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
