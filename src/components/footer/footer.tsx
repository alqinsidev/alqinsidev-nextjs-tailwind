import {
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaRobot,
  FaXTwitter,
} from 'react-icons/fa6'
import Logo from '@/components/ui/Logo'

const socials = [
  {
    href: 'https://linkedin.com/in/alqinsi',
    label: 'LinkedIn',
    icon: FaLinkedin,
    hover: 'hover:text-blue-400',
  },
  {
    href: 'https://github.com/alqinsidev',
    label: 'GitHub',
    icon: FaGithub,
    hover: 'hover:text-white',
  },
  {
    href: 'https://instagram.com/alqinsi',
    label: 'Instagram',
    icon: FaInstagram,
    hover: 'hover:text-pink-400',
  },
  {
    href: 'https://x.com/padlanalqinsi',
    label: 'X',
    icon: FaXTwitter,
    hover: 'hover:text-sky-400',
  },
  {
    href: 'mailto:padlanalqinsi@gmail.com',
    label: 'Email',
    icon: FaEnvelope,
    hover: 'hover:text-red-400',
  },
  {
    href: 'https://mavis.alqinsidev.net',
    label: 'MAVIS AI',
    icon: FaRobot,
    hover: 'hover:text-sky-400',
  },
]

const tile =
  'flex h-11 w-11 items-center justify-center rounded-xl border-2 border-gray-600 border-b-4 border-b-gray-900 bg-gray-700 text-gray-300 tactile-press focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 focus-visible:outline-offset-2'

const Footer = () => {
  return (
    <footer className='border-t-4 border-gray-950 bg-gray-800 text-gray-200'>
      <div className='mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-12 md:px-6'>
        <Logo />
        <div className='flex flex-wrap items-center justify-center gap-3'>
          {socials.map(({ href, label, icon: Icon, hover }) => {
            const external = href.startsWith('http')
            return (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className={`${tile} ${hover}`}
              >
                <Icon size={18} aria-hidden />
              </a>
            )
          })}
        </div>
      </div>
    </footer>
  )
}

export default Footer
