'use client'
import Carousel from '@/components/carousel/carousel'
import { Asset, Project } from '@/domain/response'
import { motion } from 'framer-motion'
import React, { useState } from 'react'
import ProjectDetailModal from './projectDetailModal'

const fadeIn = {
  initial: { opacity: 0, x: 40 },
  ready: { opacity: 1, x: 0, transition: { duration: 0.6 } },
}

const primaryCls =
  'flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-extrabold uppercase tracking-wider border-2 border-sky-600 border-b-4 border-b-sky-700 tactile-press'
const ghostCls =
  'flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl bg-white hover:bg-gray-50 text-gray-700 text-xs font-extrabold uppercase tracking-wider border-2 border-gray-200 border-b-4 border-b-gray-300 tactile-press'

const ProjectCard = ({ project }: { project: Project }) => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const projectAssetsUrls = project.assets.map((a: Asset) => a.uri)
  const urls = project as Project & {
    demoUrl?: string
    codeUrl?: string
    url?: string
    link?: string
    repo?: string
    github?: string
  }
  const demoHref = urls.demoUrl ?? urls.url ?? urls.link
  const codeHref = urls.codeUrl ?? urls.repo ?? urls.github
  const hasUrlButton = Boolean(demoHref || codeHref)

  const [featured, ...restTags] = project.tags

  const open = () => setIsModalOpen(true)
  const close = () => setIsModalOpen(false)

  return (
    <>
      <motion.article
        variants={fadeIn}
        initial='initial'
        whileInView='ready'
        viewport={{ once: true }}
        className='flex flex-col justify-between rounded-3xl bg-white p-6 border-2 border-gray-200 border-b-4 border-b-gray-300 hover:border-sky-400 hover:border-b-sky-500 tactile-card'
      >
        <div>
          {featured && (
            <span className='inline-block mb-3 px-3 py-1 rounded-xl bg-yellow-300 border-b-2 border-yellow-500 text-gray-800 text-xs font-extrabold uppercase tracking-wider'>
              {featured}
            </span>
          )}
          <h3 className='text-xl md:text-2xl font-extrabold text-gray-800 mb-2'>
            {project.name}
          </h3>
          <p className='text-sm font-normal text-gray-600 leading-relaxed mb-5'>
            {project.summary}
          </p>
          <div className='w-full flex justify-center mb-5'>
            <Carousel assets={projectAssetsUrls} delay={5000} />
          </div>
        </div>
        <div>
          <div className='flex flex-wrap gap-2 mb-5'>
            {restTags.map((t: string) => (
              <span
                key={t}
                className='px-3 py-1 rounded-xl bg-sky-50 text-sky-700 border-2 border-sky-200 font-mono text-xs font-bold'
              >
                {t}
              </span>
            ))}
          </div>
          <div className='flex items-center gap-3 pt-4 border-t-2 border-gray-100'>
            {demoHref && (
              <a
                href={demoHref}
                target='_blank'
                rel='noopener noreferrer'
                className={primaryCls}
              >
                Live Demo
              </a>
            )}
            {codeHref && (
              <a
                href={codeHref}
                target='_blank'
                rel='noopener noreferrer'
                className={ghostCls}
              >
                Code
              </a>
            )}
            <button
              onClick={open}
              className={hasUrlButton ? ghostCls : primaryCls}
            >
              Read More
            </button>
          </div>
        </div>
      </motion.article>
      {isModalOpen && (
        <ProjectDetailModal
          project={project}
          onClose={close}
          isOpen={isModalOpen}
        />
      )}
    </>
  )
}

export default ProjectCard
