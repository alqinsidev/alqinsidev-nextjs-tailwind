'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaArrowUpRightFromSquare, FaRobot, FaXmark } from 'react-icons/fa6'
import { LINKS } from '@/lib/links'

const MAVIS_HOST = new URL(LINKS.mavis).hostname

const MavisConfirmModal = () => {
  const [pendingUrl, setPendingUrl] = useState<string | null>(null)
  const confirmLinkRef = useRef<HTMLAnchorElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  const close = useCallback(() => {
    setPendingUrl(null)
  }, [])

  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return
      }

      const target = e.target as HTMLElement | null
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null
      if (!anchor || anchor.dataset.mavisConfirmed === 'true') return

      let parsed: URL
      try {
        parsed = new URL(anchor.href)
      } catch {
        return
      }

      if (parsed.hostname !== MAVIS_HOST) return

      e.preventDefault()
      openerRef.current = anchor
      setPendingUrl(parsed.toString())
    }

    document.addEventListener('click', onDocumentClick)
    return () => document.removeEventListener('click', onDocumentClick)
  }, [])

  useEffect(() => {
    if (!pendingUrl) return

    document.body.style.overflow = 'hidden'

    const rafId = requestAnimationFrame(() => {
      confirmLinkRef.current?.focus()
    })

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('keydown', onKeyDown)
      const hasOtherDialog = Boolean(
        document.querySelector('[role="dialog"]:not(#mavis-confirm-dialog)'),
      )
      if (!hasOtherDialog) {
        document.body.style.overflow = ''
      }
      if (openerRef.current && document.contains(openerRef.current)) {
        openerRef.current.focus()
      }
    }
  }, [pendingUrl, close])

  return (
    <AnimatePresence>
      {pendingUrl && (
        <motion.div
          id='mavis-confirm-dialog'
          role='dialog'
          aria-modal='true'
          aria-labelledby='mavis-confirm-title'
          aria-describedby='mavis-confirm-desc'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={close}
          className='fixed inset-0 z-[70] flex items-center justify-center bg-gray-900/50 px-4 py-6 backdrop-blur-sm'
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className='w-full max-w-md rounded-3xl border border-b-4 border-sky-200 border-b-sky-300 bg-white p-6 shadow-xl md:p-7'
          >
            <div className='flex items-start justify-between gap-4'>
              <div className='flex items-center gap-3'>
                <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-50 text-sky-600'>
                  <FaRobot size={18} aria-hidden />
                </div>
                <span className='inline-block rounded-lg bg-yellow-100 px-2.5 py-1 text-xs font-bold text-yellow-800'>
                  MAVIS AI
                </span>
              </div>

              <button
                type='button'
                onClick={close}
                aria-label='Close dialog'
                className='tactile-press inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-b-4 border-gray-200 border-b-gray-300 bg-white text-gray-600 hover:bg-gray-50 hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500'
              >
                <FaXmark size={15} aria-hidden />
              </button>
            </div>

            <h2
              id='mavis-confirm-title'
              className='mt-5 text-xl font-extrabold tracking-tight text-gray-900'
            >
              Open MAVIS in a new tab?
            </h2>

            <p
              id='mavis-confirm-desc'
              className='mt-2.5 text-sm leading-relaxed text-gray-600'
            >
              You&apos;re about to open Padlan&apos;s interactive AI assistant
              in a separate tab to chat about his projects, tech stack, and
              availability.
            </p>

            <div className='mt-4 inline-flex items-center gap-2 rounded-xl bg-sky-50/90 px-3 py-1.5 font-mono text-xs font-medium text-sky-700'>
              <span>{MAVIS_HOST}</span>
              <FaArrowUpRightFromSquare size={10} aria-hidden />
            </div>

            <div className='mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-gray-100 pt-5'>
              <button
                type='button'
                onClick={close}
                className='pill-btn pill-btn-neutral px-5 py-2.5'
              >
                Stay Here
              </button>
              <a
                ref={confirmLinkRef}
                href={pendingUrl}
                target='_blank'
                rel='noopener noreferrer'
                data-mavis-confirmed='true'
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('mavis:launch'))
                  close()
                }}
                className='pill-btn pill-btn-primary px-5 py-2.5'
              >
                Open MAVIS
                <FaArrowUpRightFromSquare size={11} aria-hidden />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default MavisConfirmModal
