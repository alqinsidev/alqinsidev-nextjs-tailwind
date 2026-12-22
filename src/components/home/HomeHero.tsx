'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  FaEnvelope,
  FaGithub,
  FaLayerGroup,
  FaLinkedin,
  FaRobot,
} from 'react-icons/fa6'
import { LINKS } from '@/lib/links'

const HomeHero = () => {
  return (
    <section className='w-full border-b border-sky-200/70 bg-sky-50 pt-20'>
      <div className='mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-12 px-6 py-16 md:px-8 md:py-24 lg:flex-row lg:gap-16 lg:py-28'>
        <div className='max-w-xl text-center lg:text-left'>
          <span className='inline-block rounded-full bg-sky-100 px-3.5 py-1 text-xs font-bold tracking-wide text-sky-700'>
            Full-Stack AI Engineer
          </span>

          <motion.h1
            initial={{ opacity: 0.9, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className='mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-gray-900 md:text-5xl lg:text-6xl'
          >
            Hi, I&apos;m Padlan Alqinsi.
          </motion.h1>

          <p className='mx-auto mt-6 max-w-lg text-base font-normal leading-relaxed text-gray-600 md:text-lg lg:mx-0'>
            I build AI software across the full stack, from Go and Python
            services to Next.js apps. Lately, I work on LLM and RAG systems that
            replace manual workflows.
          </p>

          <div className='mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start'>
            <Link
              href='/portfolio'
              className='tactile-press inline-flex items-center justify-center gap-2.5 rounded-2xl border-2 border-b-4 border-sky-600 border-b-sky-700 bg-sky-500 px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-white hover:bg-sky-400'
            >
              <FaLayerGroup size={14} aria-hidden />
              View Projects
            </Link>
            <a
              href={LINKS.mavis}
              target='_blank'
              rel='noopener noreferrer'
              className='tactile-press inline-flex items-center justify-center gap-2.5 rounded-2xl border-2 border-b-4 border-sky-200 border-b-sky-300 bg-white px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-sky-700 hover:bg-sky-50'
            >
              <FaRobot size={15} aria-hidden />
              Ask MAVIS
            </a>
          </div>

          <div className='mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-gray-500 lg:justify-start'>
            <a
              href={LINKS.linkedin}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-1.5 transition-colors hover:text-sky-600'
            >
              <FaLinkedin size={14} aria-hidden />
              LinkedIn
            </a>
            <a
              href={LINKS.github}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-1.5 transition-colors hover:text-sky-600'
            >
              <FaGithub size={14} aria-hidden />
              GitHub
            </a>
            <a
              href={LINKS.email}
              className='inline-flex items-center gap-1.5 transition-colors hover:text-sky-600'
            >
              <FaEnvelope size={13} aria-hidden />
              {LINKS.emailDisplay}
            </a>
          </div>
        </div>

        <div className='w-full max-w-[300px] rounded-3xl border border-b-4 border-sky-200 border-b-sky-300 bg-white p-3.5 text-center sm:max-w-xs lg:max-w-[340px]'>
          <Image
            src='https://firebasestorage.googleapis.com/v0/b/alqinsidev-project.appspot.com/o/static-assets%2Fjumbotron.webp?alt=media&token=0df711b5-a59e-47d0-9a25-962693c32850'
            width={420}
            height={420}
            alt='Padlan Alqinsi, Full-Stack AI Engineer'
            priority
            className='aspect-square w-full rounded-2xl bg-sky-50 object-contain'
          />
          <div className='mt-3.5 pb-1 font-mono text-xs font-semibold text-gray-500'>
            alqinsidev.net
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomeHero
