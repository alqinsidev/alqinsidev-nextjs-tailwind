'use client'
import {
  FaBrain,
  FaCode,
  FaCubes,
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
    name: 'Golang Services',
    category: 'Core Stack',
    icon: <FaServer />,
  },
  {
    name: 'TypeScript & Next.js',
    category: 'Web',
    icon: <FaCode />,
  },
  {
    name: 'Python & Automation',
    category: 'Data / AI',
    icon: <FaPython />,
  },
  {
    name: 'C / C++ / C#',
    category: 'Systems',
    icon: <FaMicrochip />,
  },
  {
    name: 'LLM & RAG Pipelines',
    category: 'AI',
    icon: <FaBrain />,
  },
  {
    name: 'Docker & Kubernetes',
    category: 'Infra',
    icon: <FaCubes />,
  },
]

const milestones: Milestone[] = [
  {
    year: '2018',
    title: 'Electrical Engineering, B.Eng',
    note: 'UIN Sunan Gunung Djati, GPA 3.68/4. Focus: telematics & IoT.',
    icon: <FaGraduationCap />,
    status: 'done',
  },
  {
    year: '2017 – 2018',
    title: 'Research Assistant',
    note: 'STEI Telematics Lab. Telematics systems & IoT telemetry.',
    icon: <FaFlask />,
    status: 'done',
  },
  {
    year: '2019 – 2023',
    title: 'Fullstack / IoT Engineer',
    note: 'Built ERP, IoT automation, 7+ apps; led a team of 5.',
    icon: <FaMicrochip />,
    status: 'done',
  },
  {
    year: '2023 – 2026',
    title: 'Backend Engineer',
    note: 'Event-driven microservices for 2M+ users, AI with RAG.',
    icon: <FaServer />,
    status: 'done',
  },
  {
    year: '2026',
    title: 'Senior Fullstack / AI Engineer',
    note: 'AI that turns live conversations into compliance-ready documents.',
    icon: <FaBrain />,
    status: 'current',
  },
]

const reveal = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

const AboutPage = () => {
  return (
    <div className='min-h-screen w-full border-b-4 border-yellow-200 bg-yellow-50 pt-20'>
      <div className='mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16'>
        <motion.div
          variants={reveal}
          initial='hidden'
          animate='show'
          className='mx-auto flex max-w-3xl flex-col items-center text-center'
        >
          <span className='inline-block rounded-xl border-2 border-yellow-300 bg-yellow-100 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-yellow-700'>
            Software &amp; AI Engineer
          </span>
          <h1 className='mt-4 text-3xl font-extrabold tracking-tight text-gray-800 md:text-5xl'>
            Padlan Alqinsi
          </h1>
          <div className='mt-3 font-mono text-[10px] font-bold uppercase tracking-widest text-sky-600'>
            STATUS: BUILDING AI THAT SHIPS
          </div>
          <p className='mt-5 text-sm leading-relaxed text-gray-600 md:text-base'>
            I turn manual work into software that ships. Right now I build AI
            that handles the busywork — turning live conversations into
            structured, compliance-ready documents with no note-taking in
            between.
          </p>
          <p className='mt-3 text-sm leading-relaxed text-gray-600 md:text-base'>
            Before that I engineered event-driven microservices serving
            millions of users, led a 5-engineer team shipping 7+ apps, and got
            my start in IoT telemetry.
          </p>
          <p className='mt-3 text-sm leading-relaxed text-gray-600 md:text-base'>
            These days I live in AI and automation — RAG pipelines, agentic
            workflows, and anything that deletes manual steps.
          </p>
          <div className='mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2'>
            {[
              { value: '2M+', label: 'users' },
              { value: '7+', label: 'apps' },
              { value: '17K', label: 'rpm' },
            ].map((f) => (
              <span
                key={f.label}
                className='font-mono text-[11px] font-bold uppercase tracking-widest text-sky-700'
              >
                {f.value} <span className='text-gray-400'>{f.label}</span>
              </span>
            ))}
          </div>
        </motion.div>

        <div className='mt-16'>
          <h2 className='mb-4 text-xs font-extrabold uppercase tracking-widest text-gray-400'>
            Core Stack{' '}
            <span className='font-mono text-[10px] font-bold text-yellow-600'>
              // 06
            </span>
          </h2>
          <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3'>
            {skills.map((skill) => (
              <SkillTile key={skill.name} {...skill} />
            ))}
          </div>
        </div>

        <div className='mt-16'>
          <h2 className='mb-8 text-xs font-extrabold uppercase tracking-widest text-gray-400'>
            The Path{' '}
            <span className='font-mono text-[10px] font-bold text-yellow-600'>
              // 05 STOPS
            </span>
          </h2>
          <Journey milestones={milestones} />
        </div>
      </div>
    </div>
  )
}

export default AboutPage
