'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { FaLayerGroup, FaRobot } from 'react-icons/fa6'

const heroTitleVariants = {
  begin: { opacity: 0, x: 30 },
  end: { opacity: 1, x: 0, transition: { delay: 0.2, duration: 0.6 } },
}

const heroSubTitleVariants = {
  begin: { opacity: 0 },
  end: { opacity: 1, transition: { delay: 0.5, duration: 0.6 } },
}

export default function Home() {
  return (
    <section className='flex min-h-screen w-full items-center border-b-4 border-sky-200 bg-sky-50 pt-20'>
      <div className='mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-10 px-4 py-12 md:px-6 lg:flex-row'>
        <div className='max-w-xl text-center lg:text-left'>
          <span className='inline-block rounded-xl border-2 border-sky-300 bg-sky-100 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-sky-700'>
            Software Engineer &amp; AI Builder
          </span>
          <motion.h1
            variants={heroTitleVariants}
            initial='begin'
            animate='end'
            className='mt-4 text-4xl font-extrabold leading-tight tracking-tight text-gray-800 md:text-6xl'
          >
            Halo, Saya Padlan !
          </motion.h1>
          <motion.p
            variants={heroSubTitleVariants}
            initial='begin'
            animate='end'
            className='mt-4 text-base font-normal leading-relaxed text-gray-600 md:text-lg'
          >
            Crafting Code &amp; Solving Problems – Welcome to My Tech Journey!
          </motion.p>
          <div className='mt-7 flex flex-wrap justify-center gap-3 lg:justify-start'>
            <Link
              href='/portfolio'
              className='tactile-press inline-flex items-center justify-center gap-2.5 rounded-2xl border-2 border-b-4 border-sky-600 border-b-sky-700 bg-sky-500 px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-white hover:bg-sky-400'
            >
              <FaLayerGroup aria-hidden />
              View Projects
            </Link>
            <a
              href='https://mavis.alqinsidev.net'
              target='_blank'
              rel='noopener noreferrer'
              className='tactile-press inline-flex items-center justify-center gap-2.5 rounded-2xl border-2 border-b-4 border-sky-200 border-b-sky-300 bg-white px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-sky-600 hover:bg-sky-50'
            >
              <FaRobot aria-hidden />
              Ask MAVIS
            </a>
          </div>
        </div>

        <div className='w-full max-w-xs rounded-3xl border-2 border-b-4 border-sky-200 border-b-sky-300 bg-white p-4 text-center lg:max-w-sm'>
          <Image
            src='https://firebasestorage.googleapis.com/v0/b/alqinsidev-project.appspot.com/o/static-assets%2Fjumbotron.webp?alt=media&token=0df711b5-a59e-47d0-9a25-962693c32850'
            width={420}
            height={420}
            alt='Padlan Alqinsi'
            priority
            className='aspect-square w-full rounded-2xl bg-sky-50 object-contain'
          />
          <div className='mt-3 text-xs font-extrabold text-gray-800'>
            alqinsidev.net
          </div>
          <div className='mt-0.5 font-mono text-[10px] font-bold text-sky-600'>
            STATUS: SHIPPING
          </div>
        </div>
      </div>
    </section>
  )
}
