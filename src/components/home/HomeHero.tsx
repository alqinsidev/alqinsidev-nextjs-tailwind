'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { FaArrowRight, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa6'
import { LINKS } from '@/lib/links'

const HomeHero = () => {
  return (
    <section className='w-full border-b border-sky-200/70 bg-sky-50 pt-20'>
      <div className='mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-12 px-6 py-16 md:px-8 md:py-24 lg:flex-row lg:gap-16 lg:py-28'>
        <div className='max-w-xl text-center lg:text-left'>
          <span className='inline-block rounded-full bg-sky-100 px-3.5 py-1 text-xs font-bold tracking-wide text-sky-700'>
            Senior Full-Stack AI Engineer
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
            I build LLM and RAG systems, Go and Python backends, and Next.js
            apps, from Australian fintech AI on AWS Bedrock to national data
            platforms serving 2M+ users.
          </p>

          <div className='mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start'>
            <Link
              href='/portfolio'
              data-mavis-explain="Explore Padlan's full case studies & live demos."
              data-mavis-side='left'
              data-mavis-bubble='bottom-right'
              className='pill-btn pill-btn-primary px-6 py-3.5'
            >
              View Projects
              <FaArrowRight size={12} aria-hidden />
            </Link>
            <a
              href={LINKS.mavis}
              target='_blank'
              rel='noopener noreferrer'
              data-mavis-explain='Open my full AI chat tab — ask anything about Padlan!'
              data-mavis-side='right'
              className='pill-btn pill-btn-secondary px-6 py-3.5'
            >
              Ask My AI (MAVIS)
            </a>
            <a
              href={LINKS.land}
              target='_blank'
              rel='noopener noreferrer'
              data-mavis-explain='Explore Padlan’s projects as MAVIS in a 3D world.'
              className='pill-btn pill-btn-secondary px-6 py-3.5'
            >
              Explore Land
              <FaArrowRight size={12} aria-hidden />
            </a>
          </div>

          <div className='mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-gray-500 lg:justify-start'>
            <a
              href={LINKS.linkedin}
              target='_blank'
              rel='noopener noreferrer'
              data-mavis-explain='Connect with Padlan on LinkedIn.'
              data-mavis-side='left'
              data-mavis-bubble='bottom-right'
              className='inline-flex items-center gap-1.5 transition-colors hover:text-sky-600'
            >
              <FaLinkedin size={14} aria-hidden />
              LinkedIn
            </a>
            <a
              href={LINKS.github}
              target='_blank'
              rel='noopener noreferrer'
              data-mavis-explain="Browse Padlan's repositories on GitHub."
              data-mavis-side='right'
              data-mavis-bubble='bottom-right'
              className='inline-flex items-center gap-1.5 transition-colors hover:text-sky-600'
            >
              <FaGithub size={14} aria-hidden />
              GitHub
            </a>
            <a
              href={LINKS.email}
              data-mavis-explain='Send Padlan a direct email.'
              data-mavis-side='right'
              className='inline-flex items-center gap-1.5 transition-colors hover:text-sky-600'
            >
              <FaEnvelope size={13} aria-hidden />
              {LINKS.emailDisplay}
            </a>
          </div>
        </div>

        <div
          data-mavis-explain='Based in Bandung, Indonesia — open to remote & onsite roles.'
          className='relative w-full max-w-[300px] rounded-3xl border border-b-4 border-sky-200 border-b-sky-300 bg-white p-3.5 text-center sm:max-w-xs lg:max-w-[340px]'
        >
          <span
            data-mavis-anchor='hero'
            aria-hidden
            className='pointer-events-none absolute -right-3 -top-11 hidden h-1 w-1 lg:block xl:-right-5'
          />
          <Image
            src='https://br-late-morning-a1jkb182.storage.c-1.ap-southeast-1.aws.neon.tech/alqinsidev/static-assets/jumbotron.webp'
            width={420}
            height={420}
            alt='Padlan Alqinsi, Full-Stack AI Engineer'
            priority
            className='aspect-square w-full rounded-2xl bg-sky-50 object-contain'
          />
          <div className='mt-3.5 pb-1 font-mono text-xs font-semibold text-gray-600'>
            Bandung, Indonesia · Remote / Onsite
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomeHero
