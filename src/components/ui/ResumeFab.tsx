'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaFileLines } from 'react-icons/fa6'
import { LINKS } from '@/lib/links'

const ResumeFab = () => {
  const [show, setShow] = useState(false)

  return (
    <div className='fixed bottom-6 right-4 z-40 flex items-center gap-3 md:right-6'>
      <AnimatePresence>
        {show && (
          <motion.span
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.2 }}
            className='hidden whitespace-nowrap rounded-2xl border-2 border-b-4 border-gray-700 border-b-gray-950 bg-gray-800 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-white md:block'
          >
            Download Resume (PDF)
          </motion.span>
        )}
      </AnimatePresence>
      <a
        href={LINKS.resume}
        target='_blank'
        rel='noopener noreferrer'
        aria-label='Download resume PDF'
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        onFocus={() => setShow(true)}
        onBlur={() => setShow(false)}
        className='tactile-press flex h-14 w-14 items-center justify-center rounded-full border-2 border-b-4 border-yellow-500 border-b-yellow-600 bg-yellow-400 text-gray-800 shadow-lg hover:bg-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500'
      >
        <FaFileLines size={22} aria-hidden />
      </a>
    </div>
  )
}

export default ResumeFab
