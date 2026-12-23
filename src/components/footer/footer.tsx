import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaRobot,
  FaXTwitter,
} from 'react-icons/fa6'
import { LINKS } from '@/lib/links'

const socials = [
  {
    href: LINKS.linkedin,
    label: 'LinkedIn',
    icon: FaLinkedin,
    hover: 'hover:text-sky-400',
  },
  {
    href: LINKS.github,
    label: 'GitHub',
    icon: FaGithub,
    hover: 'hover:text-white',
  },
  {
    href: LINKS.mavis,
    label: 'MAVIS AI',
    icon: FaRobot,
    hover: 'hover:text-sky-400',
  },
  {
    href: LINKS.x,
    label: 'X',
    icon: FaXTwitter,
    hover: 'hover:text-sky-400',
  },
  {
    href: LINKS.email,
    label: 'Email',
    icon: FaEnvelope,
    hover: 'hover:text-yellow-300',
  },
]

const tile =
  'flex h-10 w-10 items-center justify-center rounded-xl border border-gray-700 border-b-4 border-b-gray-950 bg-gray-700/80 text-gray-300 tactile-press focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 focus-visible:outline-offset-2'

const Footer = () => {
  return (
    <footer className='border-t border-gray-700 bg-gray-800 text-gray-200'>
      <div className='mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-14 text-center md:flex-row md:px-8 md:py-16 md:text-left'>
        <div>
          <div className='text-base font-extrabold tracking-tight text-white'>
            Padlan Alqinsi
          </div>
          <div className='mt-1 text-sm text-gray-300'>
            Senior Full-Stack AI Engineer
          </div>
          <a
            href={LINKS.email}
            className='mt-1 inline-block font-mono text-xs text-sky-400 transition-colors hover:text-sky-300'
          >
            {LINKS.emailDisplay}
          </a>
        </div>

        <div className='flex flex-col items-center gap-3 md:items-end'>
          <div className='flex flex-wrap items-center justify-center gap-2.5'>
            {socials.map(({ href, label, icon: Icon, hover }) => {
              const external = href.startsWith('http')
              return (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  title={label}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className={`${tile} ${hover}`}
                >
                  <Icon size={16} aria-hidden />
                </a>
              )
            })}
          </div>
          <p className='text-xs text-gray-400'>
            © 2026 Padlan Alqinsi. Built with Next.js.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
