'use client'
import React, { useEffect, useRef, FC } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { FaXmark } from 'react-icons/fa6'
import { Project } from '@/domain/response'

interface ProjectDetailModalProps {
  project: Project
  onClose: () => void
  isOpen: boolean
}

const ProjectDetailModal: FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  isOpen,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const opener = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    return () => {
      document.body.style.overflow = ''
      opener?.focus()
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-label={project.name}
      onClick={onClose}
      className='fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 px-4 py-6 backdrop-blur-sm'
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className='flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-b-4 border-gray-200 border-b-gray-300 bg-white shadow-xl'
      >
        <div className='flex items-center justify-between gap-4 border-b border-gray-200 bg-white px-6 py-5 md:px-8'>
          <h2 className='truncate text-base font-extrabold tracking-tight text-gray-900 md:text-lg'>
            {project.name}
          </h2>
          <button
            ref={closeBtnRef}
            type='button'
            onClick={onClose}
            aria-label='Close case study'
            className='tactile-press inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-b-4 border-gray-200 border-b-gray-300 bg-white text-gray-600 hover:bg-gray-50 hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500'
          >
            <FaXmark size={16} aria-hidden />
          </button>
        </div>

        <div className='overflow-y-auto bg-white px-6 py-6 md:px-10 md:py-8'>
          <div className='mx-auto max-w-2xl'>
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ ...props }) => (
                  <h1
                    className='mb-3 mt-6 text-2xl font-extrabold text-gray-900 first:mt-0'
                    {...props}
                  />
                ),
                h2: ({ ...props }) => (
                  <h2
                    className='mb-2.5 mt-6 text-xl font-extrabold text-gray-900 first:mt-0'
                    {...props}
                  />
                ),
                h3: ({ ...props }) => (
                  <h3
                    className='mb-2 mt-5 text-lg font-bold text-gray-900'
                    {...props}
                  />
                ),
                p: ({ ...props }) => (
                  <p
                    className='mb-4 text-sm leading-relaxed text-gray-600 md:text-base'
                    {...props}
                  />
                ),
                a: ({ ...props }) => (
                  <a
                    className='font-semibold text-sky-600 underline transition-colors hover:text-sky-700'
                    target='_blank'
                    rel='noopener noreferrer'
                    {...props}
                  />
                ),
                ul: ({ ...props }) => (
                  <ul className='mb-4 list-disc space-y-2 pl-5' {...props} />
                ),
                ol: ({ ...props }) => (
                  <ol className='mb-4 list-decimal space-y-2 pl-5' {...props} />
                ),
                li: ({ ...props }) => (
                  <li
                    className='text-sm leading-relaxed text-gray-600 md:text-base'
                    {...props}
                  />
                ),
                strong: ({ ...props }) => (
                  <strong className='font-bold text-gray-900' {...props} />
                ),
              }}
            >
              {(project.detail || '').replace(/ {2,}/g, '\n\n')}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectDetailModal
