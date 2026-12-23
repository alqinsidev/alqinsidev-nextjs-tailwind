import Image from 'next/image'
import { getPortfolioProjects } from '@/services/portfolio'
import PortfolioList from './components/portfolioList'

export const revalidate = 300

export default async function PortfolioPage() {
  const portfolios = await getPortfolioProjects()

  return (
    <main className='flex w-full flex-col'>
      <section className='border-b border-sky-200/70 bg-sky-50 pt-20'>
        <div className='mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 py-16 md:flex-row md:gap-16 md:px-8 md:py-24'>
          <div className='flex w-full flex-col justify-center text-center md:w-7/12 md:text-left'>
            <p className='text-xs font-bold uppercase tracking-widest text-sky-600'>
              Portfolio
            </p>
            <h1 className='mt-3 text-3xl font-extrabold tracking-tight text-gray-900 md:text-5xl'>
              Selected Projects
            </h1>
            <p className='mx-auto mt-5 max-w-lg text-base leading-relaxed text-gray-600 md:mx-0'>
              AI assistants, high-traffic Go backends, and web and mobile apps I
              have built and shipped.
            </p>
          </div>
          <div className='flex w-full justify-center md:w-5/12'>
            <Image
              src='/images/portfolio-hero.jpg'
              width={640}
              height={480}
              alt='Full-Stack AI architecture connecting LLM intelligence, API services, and web interfaces'
              priority
              className='h-auto w-full max-w-[460px] rounded-3xl object-contain'
              sizes='(max-width: 768px) 100vw, (max-width: 1200px) 42vw, 460px'
            />
          </div>
        </div>
      </section>

      <section className='border-b border-gray-200/80 bg-white'>
        <div className='mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24'>
          <PortfolioList projects={portfolios} />
        </div>
      </section>
    </main>
  )
}
