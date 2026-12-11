'use client'

import React, { useEffect, useRef } from 'react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  title?: string
  onSubmit?: () => void // Added onSubmit prop
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  title,
  onSubmit,
}) => {
  const modalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key === 'Enter') {
        const target = event.target as HTMLElement
        if (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA') {
          if (onSubmit) {
            onSubmit()
          } else {
            onClose()
          }
        }
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose, onSubmit])

  if (!isOpen) return null

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4'>
      <div
        ref={modalRef}
        role='dialog'
        aria-modal='true'
        aria-label={title || 'Modal'}
        className='flex max-h-[90vh] w-full max-w-[820px] flex-col overflow-hidden rounded-3xl border-2 border-gray-300 border-b-4 border-b-gray-400 bg-white shadow-xl'
      >
        <div className='flex items-center justify-between border-b-2 border-gray-200 bg-gray-100 px-4 py-2'>
          <div className='flex min-w-0 items-center gap-2'>
            <div className='flex items-center gap-1.5'>
              <span className='h-3 w-3 rounded-full border-b-2 border-red-600 bg-red-400' />
              <span className='h-3 w-3 rounded-full border-b-2 border-yellow-600 bg-yellow-400' />
              <span className='h-3 w-3 rounded-full border-b-2 border-green-600 bg-green-400' />
            </div>
            {title && (
              <h2 className='ml-2 truncate text-xs font-extrabold uppercase tracking-wider text-gray-600'>
                {title}
              </h2>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label='Close modal'
            className='tactile-press flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 border-gray-200 border-b-4 border-b-gray-300 bg-white text-lg leading-none text-gray-600'
          >
            &times;
          </button>
        </div>
        <div className='overflow-y-auto'>{children}</div>
      </div>
    </div>
  )
}

export default Modal
