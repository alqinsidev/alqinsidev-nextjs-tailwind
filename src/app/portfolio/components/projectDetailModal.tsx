'use client'
import React, { useEffect, FC } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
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
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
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
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4'>
      <div className='w-full max-w-[820px] max-h-[90vh] bg-white rounded-3xl border-2 border-gray-300 border-b-4 border-b-gray-400 overflow-hidden shadow-xl'>
        <div className='flex items-center justify-between gap-3 bg-gray-100 px-4 py-2 border-b-2 border-gray-200'>
          <div className='flex space-x-2'>
            <button
              onClick={onClose}
              aria-label='Close'
              className='w-4 h-4 bg-red-500 rounded-full border-b-2 border-red-700 tactile-press'
            />
            <span className='w-4 h-4 bg-yellow-400 rounded-full border-b-2 border-yellow-600' />
            <span className='w-4 h-4 bg-green-500 rounded-full border-b-2 border-green-700' />
          </div>
          <span className='text-sm font-mono font-bold uppercase tracking-widest text-gray-600 truncate px-3'>
            {project.name}
          </span>
          <button
            onClick={onClose}
            aria-label='Close detail'
            className='px-3 py-1 rounded-xl bg-white text-gray-600 border-2 border-gray-200 border-b-4 border-b-gray-300 text-[11px] font-extrabold uppercase tactile-press'
          >
            Close
          </button>
        </div>

        <div className='p-4 md:p-6 max-h-[80vh] overflow-y-auto bg-gray-50 prose-lg'>
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ ...props }) => (
                <h1
                  className='text-2xl md:text-3xl font-extrabold mt-4 mb-2'
                  {...props}
                />
              ),
              h2: ({ ...props }) => (
                <h2
                  className='text-xl md:text-2xl font-bold mt-4 mb-2'
                  {...props}
                />
              ),
              h3: ({ ...props }) => (
                <h3
                  className='text-lg md:text-xl font-semibold mt-3 mb-1'
                  {...props}
                />
              ),
              p: ({ ...props }) => (
                <p className='text-gray-700 leading-relaxed' {...props} />
              ),
              a: ({ ...props }) => (
                <a
                  className='text-sky-600 hover:text-sky-800 underline transition-all'
                  target='_blank'
                  rel='noopener noreferrer'
                  {...props}
                />
              ),
              ul: ({ ...props }) => (
                <ul className='list-disc pl-6 space-y-1' {...props} />
              ),
              ol: ({ ...props }) => (
                <ol className='list-decimal pl-6 space-y-1' {...props} />
              ),
              li: ({ ...props }) => (
                <li className='text-gray-700' {...props} />
              ),
              strong: ({ ...props }) => (
                <strong
                  className='text-md font-extrabold text-gray-900'
                  {...props}
                />
              ),
            }}
          >
            {project.detail.replace(/\s{2,}/g, '\n\n')}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  )
}

export default ProjectDetailModal
