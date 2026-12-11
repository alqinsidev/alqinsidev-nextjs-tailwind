import {
  FaBrain,
  FaCode,
  FaCubes,
  FaMicrochip,
  FaPython,
  FaServer,
} from 'react-icons/fa6'
import SkillTile from '@/components/ui/SkillTile'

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

const AboutPage = () => {
  return (
    <div className='min-h-screen w-full border-b-4 border-yellow-200 bg-yellow-50 pt-20'>
      <div className='mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16'>
        <div className='flex flex-col gap-10 lg:flex-row'>
          <div className='lg:w-1/2'>
            <h2 className='text-3xl font-extrabold tracking-tight text-gray-800 md:text-4xl'>
              PADLAN ALQINSI
            </h2>
            <p className='mt-2 text-sm font-bold uppercase tracking-wider text-yellow-700'>
              Software Engineer, IT Enthusiast
            </p>
            <div className='mt-6 space-y-4 text-sm leading-relaxed text-gray-600'>
              <p>
                I graduated as an Electrical Engineer and transitioned into
                software development, where I now focus on building scalable and
                efficient systems.
              </p>
              <p>
                Throughout my career, I have worked with various programming
                languages, each tailored to different aspects of software
                development. I use C, C++, and C# for systems programming and
                performance-critical applications. For data processing,
                automation, and machine learning, I leverage Python to extract
                insights and optimize workflows.
              </p>
              <p>
                On the web and backend side, I have experience with PHP and
                JavaScript for dynamic applications, while Go has become my
                go-to language for building high-performance, scalable services.
              </p>
              <p>
                Currently, I am exploring AI and automation, focusing on how
                these technologies can optimize development workflows and
                enhance system efficiency. I am particularly interested in
                leveraging AI for predictive analytics, automated
                decision-making, and streamlining software development
                processes. By integrating AI-driven automation, I aim to build
                smarter, more adaptive applications.
              </p>
            </div>
          </div>
          <div className='grid grid-cols-1 content-start gap-3 sm:grid-cols-2 lg:w-1/2'>
            {skills.map((skill) => (
              <SkillTile key={skill.name} {...skill} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutPage
