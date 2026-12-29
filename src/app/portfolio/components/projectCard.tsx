'use client'
import Carousel from '@/components/carousel/carousel'
import { Asset, Project } from '@/domain/response'
import { motion } from 'framer-motion'
import React, { useState } from 'react'
import { FaArrowUpRightFromSquare, FaCode, FaLayerGroup } from 'react-icons/fa6'
import ProjectDetailModal from './projectDetailModal'
import { landProjectLink } from '@/lib/land-links'

const fadeIn = {
  initial: { opacity: 0, y: 12 },
  ready: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

const primaryCls = 'pill-btn pill-btn-primary px-5 py-2.5'
const ghostCls = 'pill-btn pill-btn-secondary px-5 py-2.5'
const compactPrimaryCls = 'pill-btn pill-btn-primary px-4 py-2'
const compactGhostCls = 'pill-btn pill-btn-secondary px-4 py-2'

const ProjectCard = ({
  project,
  variant = 'featured',
}: {
  project: Project
  variant?: 'featured' | 'compact'
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const projectAssetsUrls = (project.assets || []).map((a: Asset) => a.uri)
  const demoHref = project.demoUrl
  const codeHref = project.codeUrl
  const hasUrlButton = Boolean(demoHref || codeHref)

  const [featured, ...restTags] = project.tags || []
  const anchorId =
    project.slug ||
    project.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')

  const landHref = landProjectLink(anchorId)

  const open = () => setIsModalOpen(true)
  const close = () => setIsModalOpen(false)

  if (variant === 'compact') {
    const visibleTags = restTags.slice(0, 4)
    const extraTagCount = Math.max(0, restTags.length - visibleTags.length)

    return (
      <>
        <motion.div
          id={anchorId}
          variants={fadeIn}
          initial='initial'
          whileInView='ready'
          viewport={{ once: true, amount: 0.12 }}
          className='h-full scroll-mt-28'
        >
          <article className='tactile-card flex h-full flex-col rounded-3xl border border-b-4 border-gray-200 border-b-gray-300 bg-white p-6 hover:border-sky-300 hover:border-b-sky-400 md:p-7'>
            {/* Media Header */}
            <div>
              {projectAssetsUrls.length > 0 ? (
                <Carousel
                  assets={projectAssetsUrls}
                  delay={5500}
                  label={project.name}
                  compact
                />
              ) : (
                <div className='flex h-[205px] flex-col items-center justify-center rounded-2xl border border-sky-100 bg-sky-50/70 p-6 text-center md:h-[220px]'>
                  <div className='flex h-12 w-12 items-center justify-center rounded-2xl border-b-4 border-sky-700 bg-sky-500 text-xl text-white'>
                    <FaLayerGroup aria-hidden />
                  </div>
                  <p className='mt-3 text-xs font-bold uppercase tracking-widest text-sky-700'>
                    {featured || 'Case Study'}
                  </p>
                  <p className='mt-1.5 max-w-xs text-sm font-semibold leading-snug text-gray-700'>
                    {project.name}
                  </p>
                </div>
              )}
            </div>

            {/* Body */}
            <div className='mt-5 flex flex-1 flex-col'>
              {featured && (
                <div>
                  <span className='inline-block rounded-lg bg-yellow-100 px-2.5 py-1 text-xs font-bold text-yellow-800'>
                    {featured}
                  </span>
                </div>
              )}

              <h3 className='mt-3 text-xl font-extrabold tracking-tight text-gray-900'>
                {project.name}
              </h3>

              <p className='mt-2.5 line-clamp-3 text-sm leading-relaxed text-gray-600'>
                {project.summary}
              </p>

              {project.contribution && (
                <div className='mt-4 line-clamp-2 border-l-2 border-sky-400 pl-3 text-xs leading-relaxed text-gray-600'>
                  <span className='font-bold text-gray-900'>My Role: </span>
                  {project.contribution}
                </div>
              )}

              <div className='mt-5 flex flex-wrap gap-1.5'>
                {visibleTags.map((t: string) => (
                  <span
                    key={t}
                    className='rounded-lg bg-sky-50/90 px-2.5 py-1 font-mono text-xs font-medium text-sky-700'
                  >
                    {t}
                  </span>
                ))}
                {extraTagCount > 0 && (
                  <span className='rounded-lg bg-gray-100/90 px-2 py-1 font-mono text-xs font-medium text-gray-500'>
                    +{extraTagCount}
                  </span>
                )}
              </div>

              <div className='mt-auto pt-6'>
                <div className='flex flex-wrap items-center gap-2.5 border-t border-gray-100 pt-5'>
                  {demoHref && (
                    <a
                      href={demoHref}
                      target='_blank'
                      rel='noopener noreferrer'
                      className={compactPrimaryCls}
                    >
                      Live Demo
                      <FaArrowUpRightFromSquare size={10} aria-hidden />
                    </a>
                  )}
                  {codeHref && (
                    <a
                      href={codeHref}
                      target='_blank'
                      rel='noopener noreferrer'
                      className={compactGhostCls}
                    >
                      <FaCode size={11} aria-hidden />
                      Code
                    </a>
                  )}
                  <button
                    type='button'
                    onClick={open}
                    className={
                      hasUrlButton ? compactGhostCls : compactPrimaryCls
                    }
                  >
                    Case Study
                  </button>
                  {landHref && (
                    <a href={landHref} target='_blank' rel='noopener noreferrer' className='inline-flex items-center gap-1.5 py-3 text-xs font-bold text-sky-700 hover:underline focus-visible:outline-sky-700'>
                      Explore in 3D <FaArrowUpRightFromSquare size={10} aria-hidden />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        </motion.div>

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

  return (
    <>
      <motion.div
        id={anchorId}
        variants={fadeIn}
        initial='initial'
        whileInView='ready'
        viewport={{ once: true, amount: 0.15 }}
        className='scroll-mt-28'
      >
        <article className='tactile-card rounded-3xl border border-b-4 border-gray-200 border-b-gray-300 bg-white p-7 hover:border-sky-300 hover:border-b-sky-400 md:p-9 lg:p-10'>
          <div className='grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12'>
            {/* Content Column */}
            <div className='flex flex-col lg:col-span-7'>
              {featured && (
                <div>
                  <span className='inline-block rounded-lg bg-yellow-100 px-3 py-1 text-xs font-bold text-yellow-800'>
                    {featured}
                  </span>
                </div>
              )}

              <h2 className='mt-3.5 text-2xl font-extrabold tracking-tight text-gray-900 md:text-3xl'>
                {project.name}
              </h2>

              <p className='mt-3.5 max-w-prose text-sm leading-relaxed text-gray-600 md:text-base'>
                {project.summary}
              </p>

              {project.contribution && (
                <div className='mt-5 border-l-2 border-sky-400 pl-4 text-sm leading-relaxed text-gray-600'>
                  <span className='font-bold text-gray-900'>My Role: </span>
                  {project.contribution}
                </div>
              )}

              <div className='mt-6 flex flex-wrap gap-2'>
                {restTags.map((t: string) => (
                  <span
                    key={t}
                    className='rounded-lg bg-sky-50/90 px-2.5 py-1 font-mono text-xs font-medium text-sky-700'
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className='mt-7 flex flex-wrap items-center gap-3 border-t border-gray-100 pt-6'>
                {demoHref && (
                  <a
                    href={demoHref}
                    target='_blank'
                    rel='noopener noreferrer'
                    className={primaryCls}
                  >
                    Live Demo
                    <FaArrowUpRightFromSquare size={11} aria-hidden />
                  </a>
                )}
                {codeHref && (
                  <a
                    href={codeHref}
                    target='_blank'
                    rel='noopener noreferrer'
                    className={ghostCls}
                  >
                    <FaCode size={12} aria-hidden />
                    Code
                  </a>
                )}
                <button
                  type='button'
                  onClick={open}
                  className={hasUrlButton ? ghostCls : primaryCls}
                >
                  Read Case Study
                </button>
                {landHref && (
                  <a href={landHref} target='_blank' rel='noopener noreferrer' className='inline-flex items-center gap-1.5 py-3 text-sm font-bold text-sky-700 hover:underline focus-visible:outline-sky-700'>
                    Explore in 3D <FaArrowUpRightFromSquare size={11} aria-hidden />
                  </a>
                )}
              </div>
            </div>

            {/* Media Column */}
            <div className='lg:col-span-5'>
              {projectAssetsUrls.length > 0 ? (
                <Carousel
                  assets={projectAssetsUrls}
                  delay={5000}
                  label={project.name}
                />
              ) : (
                <div className='flex h-[260px] flex-col items-center justify-center rounded-2xl border border-sky-100 bg-sky-50/70 p-8 text-center md:h-[280px]'>
                  <div className='flex h-14 w-14 items-center justify-center rounded-2xl border-b-4 border-sky-700 bg-sky-500 text-2xl text-white'>
                    <FaLayerGroup aria-hidden />
                  </div>
                  <p className='mt-4 text-xs font-bold uppercase tracking-widest text-sky-700'>
                    {featured || 'Case Study'}
                  </p>
                  <p className='mt-2 max-w-xs text-sm font-semibold leading-relaxed text-gray-700'>
                    {project.name}
                  </p>
                </div>
              )}
            </div>
          </div>
        </article>
      </motion.div>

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
