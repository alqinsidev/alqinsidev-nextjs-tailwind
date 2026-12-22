'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { FaBars, FaFileLines, FaXmark } from 'react-icons/fa6'
import NavLink from './navLink'
import { LINKS } from '@/lib/links'

export interface UrlLink {
  url: string
  label: string
  target?: string
}

const url: UrlLink[] = [
  { url: '/', label: 'Home' },
  { url: '/about', label: 'About' },
  { url: '/portfolio', label: 'Portfolio' },
  { url: LINKS.mavis, label: 'MAVIS AI', target: '_blank' },
]

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const hamburgerRef = useRef<HTMLButtonElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
      closeBtnRef.current?.focus()
    } else {
      document.body.style.overflow = ''
      if (wasOpen.current) hamburgerRef.current?.focus()
    }
    wasOpen.current = open
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header className='fixed left-0 right-0 top-0 z-50 h-20 border-b border-gray-200/80 bg-white/90 backdrop-blur-md'>
        <div className='mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-6 md:px-8'>
          <Link
            href='/'
            className='tactile-press flex items-center overflow-hidden rounded-2xl border-2 border-b-4 border-sky-600 border-b-sky-700 text-base font-extrabold tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 md:text-lg'
          >
            <span className='bg-sky-500 px-2.5 py-1 text-white md:px-3'>
              alqinsi
            </span>
            <span className='bg-yellow-300 px-2 py-1 text-gray-800 md:px-2.5'>
              dev
            </span>
          </Link>

          <nav className='hidden items-center gap-1.5 md:flex'>
            {url.map((link) => (
              <NavLink key={link.url} link={link} />
            ))}
            <a
              href={LINKS.resume}
              target='_blank'
              rel='noopener noreferrer'
              className='tactile-press ml-3 inline-flex items-center gap-2 rounded-xl border-2 border-b-4 border-yellow-500 border-b-yellow-600 bg-yellow-400 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-gray-800 hover:bg-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500'
            >
              <FaFileLines size={13} aria-hidden />
              Resume
            </a>
          </nav>

          <button
            ref={hamburgerRef}
            type='button'
            aria-label='Open menu'
            aria-expanded={open}
            aria-controls='mobile-menu'
            onClick={() => setOpen(true)}
            className='tactile-press rounded-2xl border-2 border-b-4 border-sky-200 border-b-sky-300 bg-sky-50 p-3 text-sky-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 md:hidden'
          >
            <FaBars size={18} aria-hidden />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id='mobile-menu'
            role='dialog'
            aria-modal='true'
            aria-label='Menu'
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className='fixed inset-0 z-[60] flex flex-col bg-sky-50 p-6 md:hidden'
          >
            <div className='flex items-center justify-between'>
              <div className='flex items-center overflow-hidden rounded-2xl border-2 border-b-4 border-sky-600 border-b-sky-700 text-base font-extrabold tracking-tight'>
                <span className='bg-sky-500 px-2.5 py-1 text-white'>
                  alqinsi
                </span>
                <span className='bg-yellow-300 px-2 py-1 text-gray-800'>
                  dev
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type='button'
                aria-label='Close menu'
                onClick={() => setOpen(false)}
                className='tactile-press rounded-2xl border-2 border-b-4 border-gray-200 border-b-gray-300 bg-white p-3 text-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500'
              >
                <FaXmark size={18} aria-hidden />
              </button>
            </div>

            <nav className='mt-10 flex flex-col gap-3'>
              {url.map((link) =>
                link.url.startsWith('http') ? (
                  <a
                    key={link.url}
                    href={link.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    onClick={() => setOpen(false)}
                    className='tactile-press w-full rounded-2xl border border-b-4 border-gray-200 border-b-gray-300 bg-white py-3.5 text-center text-sm font-bold text-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500'
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.url}
                    href={link.url}
                    onClick={() => setOpen(false)}
                    className='tactile-press w-full rounded-2xl border border-b-4 border-gray-200 border-b-gray-300 bg-white py-3.5 text-center text-sm font-bold text-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500'
                  >
                    {link.label}
                  </Link>
                )
              )}
              <a
                href={LINKS.resume}
                target='_blank'
                rel='noopener noreferrer'
                onClick={() => setOpen(false)}
                className='tactile-press mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-b-4 border-yellow-500 border-b-yellow-600 bg-yellow-400 py-3.5 text-center text-sm font-extrabold uppercase tracking-wider text-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500'
              >
                <FaFileLines size={14} aria-hidden />
                Resume (PDF)
              </a>
            </nav>

            <div className='mt-auto text-center font-mono text-xs font-medium text-gray-500'>
              alqinsidev.net
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
