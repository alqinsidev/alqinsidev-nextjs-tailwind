'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UrlLink } from './navbar'

const NavLink = ({ link }: { link: UrlLink }) => {
  const pathname = usePathname()
  const active = pathname === link.url

  const className = `rounded-xl border-2 px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${
    active
      ? 'border-b-4 border-sky-300 border-b-sky-400 bg-sky-100 text-sky-700'
      : 'border-transparent text-gray-600 hover:bg-sky-50 hover:text-sky-600'
  }`

  if (link.url.startsWith('http')) {
    return (
      <a
        href={link.url}
        target={link.target ?? '_blank'}
        rel='noopener noreferrer'
        className={className}
      >
        {link.label}
      </a>
    )
  }

  return (
    <Link href={link.url} className={className}>
      {link.label}
    </Link>
  )
}

export default NavLink
