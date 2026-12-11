'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { FaBars, FaXmark } from 'react-icons/fa6'
import NavLink from './navLink'

export interface UrlLink {
  url: string
  label: string
  target?: string
}

const url: UrlLink[] = [
  { url: '/', label: 'Home' },
  { url: '/about', label: 'About' },
  { url: '/portfolio', label: 'Portfolio' },
  { url: 'https://mavis.alqinsidev.net', label: 'MAVIS AI', target: '_blank' },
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
      <header className='fixed left-0 right-0 top-0 z-50 h-20 border-b-4 border-sky-200 bg-white/95 backdrop-blur-sm'>
      <div className='mx-auto flex h-full max-w-6xl items-center justify-between gap-3 px-4 md:px-6'>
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

        <nav className='hidden items-center gap-2 md:flex'>
          {url.map((link) => (
            <NavLink key={link.url} link={link} />
          ))}
        </nav>

        <button
          ref={hamburgerRef}
          type='button'
          aria-label='Open menu'
          aria-expanded={open}
          aria-controls='mobile-menu'
          onClick={() => setOpen(true)}
          className='tactile-press rounded-2xl border-2 border-b-4 border-sky-200 border-b-sky-300 bg-sky-100 p-3 text-sky-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 md:hidden'
        >
          <FaBars size={20} aria-hidden />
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
            className='fixed inset-0 z-[60] flex flex-col bg-sky-300 p-5 md:hidden'
          >
            <div className='flex items-center justify-between'>
              <div className='flex items-center overflow-hidden rounded-2xl border-2 border-b-4 border-sky-600 border-b-sky-700 text-base font-extrabold tracking-tight md:text-lg'>
                <span className='bg-sky-500 px-2.5 py-1 text-white md:px-3'>
                  alqinsi
                </span>
                <span className='bg-yellow-300 px-2 py-1 text-gray-800 md:px-2.5'>
                  dev
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type='button'
                aria-label='Close menu'
                onClick={() => setOpen(false)}
                className='tactile-press rounded-2xl border-2 border-b-4 border-sky-400 border-b-sky-600 bg-white p-3 text-sky-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500'
              >
                <FaXmark size={20} aria-hidden />
              </button>
            </div>

            <nav className='mt-8 flex flex-col gap-3'>
              {url.map((link) =>
                link.url.startsWith('http') ? (
                  <a
                    key={link.url}
                    href={link.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    onClick={() => setOpen(false)}
                    className='tactile-press w-full rounded-2xl border-2 border-b-4 border-sky-400 border-b-sky-600 bg-white py-3.5 text-center text-sm font-extrabold uppercase tracking-wider text-sky-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500'
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.url}
                    href={link.url}
                    onClick={() => setOpen(false)}
                    className='tactile-press w-full rounded-2xl border-2 border-b-4 border-sky-400 border-b-sky-600 bg-white py-3.5 text-center text-sm font-extrabold uppercase tracking-wider text-sky-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500'
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>

            <div className='mt-auto text-center font-mono text-[11px] font-bold uppercase tracking-widest text-sky-900'>
              alqinsidev.net
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
