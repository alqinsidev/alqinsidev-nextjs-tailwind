'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UrlLink } from './navbar'

const NavLink = ({ link }: { link: UrlLink }) => {
  const pathname = usePathname()
  const active = pathname === link.url

  const className = `rounded-xl border px-3.5 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${
    active
      ? 'border-sky-200 bg-sky-50 text-sky-700'
      : 'border-transparent text-gray-600 hover:bg-gray-50 hover:text-gray-900'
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
