/* eslint-disable react/no-unescaped-entities */
'use client'
import { Project } from '@/domain/response'
import React, { useState, useEffect } from 'react'
import ProjectCard from './components/projectCard'
import Image from 'next/image'
import { motion } from 'framer-motion'

const rightVariants = {
  start: { opacity: 0, x: 20 },
  end: { opacity: 1, x: 0, transition: { duration: 0.6 } },
}
const leftVariants = {
  start: { opacity: 0, x: -20 },
  end: { opacity: 1, x: 0, transition: { duration: 0.6 } },
}

const PortfolioPage = () => {
  const [portfolios, setPortfolios] = useState<Project[]>([])

  useEffect(() => {
    getData()
  }, [])

  async function getData() {
    const res = await fetch('/api/portfolio')
    if (!res.ok) {
      throw new Error('Failed to fetch data')
    }
    const data = await res.json()
    setPortfolios(data)
  }

  return (
    <div className='w-full flex flex-col'>
      <section className='bg-sky-50 border-b-4 border-sky-200 pt-20'>
        <div className='max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16 flex flex-col md:flex-row items-center gap-8 md:gap-12'>
          <motion.div
            variants={leftVariants}
            initial='start'
            animate='end'
            className='w-full md:w-1/2 flex justify-center'
          >
            <Image
              src={'https://firebasestorage.googleapis.com/v0/b/alqinsidev-project.appspot.com/o/static-assets%2Fportfolio-banner.svg?alt=media&token=bff577d2-19af-4870-8c60-7fee72b731d6'}
              width={600}
              height={500}
              alt='Portfolio banner illustration'
              priority
              className='w-full h-auto max-w-[600px] max-h-[500px] object-contain'
              sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px'
            />
          </motion.div>
          <motion.div
            variants={rightVariants}
            initial='start'
            animate='end'
            className='w-full md:w-1/2 flex flex-col justify-center'
          >
            <h1 className='text-3xl md:text-4xl font-extrabold tracking-tight text-gray-800 mb-4 text-center md:text-left'>
              MY PORTFOLIO
            </h1>
            <p className='text-sm md:text-base text-gray-600 leading-relaxed mb-3 text-center md:text-left'>
              Welcome to my portfolio section, as a software engineer let me
              introduce you some valuable work's of mine
            </p>
            <p className='text-sm md:text-base text-gray-600 leading-relaxed text-center md:text-left'>
              Keep visit this page, I'm constantly expanding my portfolio with
              new and exciting projects, so be sure to check back and explore
              the full range of my capabilities.
            </p>
          </motion.div>
        </div>
      </section>

      <section className='bg-white border-b-4 border-gray-200'>
        <div className='mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 md:px-6'>
          {portfolios.map((project: Project) => (
            <ProjectCard project={project} key={project.name} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default PortfolioPage
