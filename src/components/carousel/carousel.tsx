'use client'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'

interface CarouselProps {
  assets: string[]
  delay?: number
  label?: string
  compact?: boolean
}

const Carousel: React.FC<CarouselProps> = ({
  assets,
  delay = 5000,
  label = 'Project',
  compact = false,
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const hasMultiple = assets.length > 1

  useEffect(() => {
    if (!hasMultiple) return
    const id = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % assets.length)
    }, delay)
    return () => clearInterval(id)
  }, [assets.length, delay, hasMultiple])

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % assets.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? assets.length - 1 : prevIndex - 1
    )
  }

  const arrowCls =
    'flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white/95 text-gray-700 shadow-sm transition-colors hover:border-sky-300 hover:text-sky-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500'

  const isFullBleedVisual =
    !hasMultiple && assets[0]?.startsWith('/images/')

  return (
    <div className='relative mx-auto w-full'>
      <div
        className={`relative flex items-center justify-center overflow-hidden rounded-2xl border ${
          compact ? 'h-[205px] md:h-[220px]' : 'h-[260px] md:h-[290px]'
        } ${
          isFullBleedVisual
            ? 'border-sky-100 bg-sky-50'
            : 'border-gray-200/80 bg-gray-50/70 p-4'
        }`}
      >
        {hasMultiple && (
          <div className='pointer-events-none absolute inset-x-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-between'>
            <button
              type='button'
              onClick={prevImage}
              className={`pointer-events-auto ${arrowCls}`}
              aria-label='Previous image'
            >
              <FaArrowLeft className='h-3.5 w-3.5' aria-hidden />
            </button>
            <button
              type='button'
              onClick={nextImage}
              className={`pointer-events-auto ${arrowCls}`}
              aria-label='Next image'
            >
              <FaArrowRight className='h-3.5 w-3.5' aria-hidden />
            </button>
          </div>
        )}

        <AnimatePresence mode='wait' initial={false}>
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className={`absolute inset-0 flex h-full w-full items-center justify-center ${
              isFullBleedVisual ? 'p-0' : 'p-4'
            }`}
          >
            <Image
              src={assets[currentImageIndex]}
              alt={`${label} preview ${currentImageIndex + 1}`}
              width={640}
              height={480}
              className={
                isFullBleedVisual
                  ? 'h-full w-full object-contain'
                  : 'max-h-full max-w-full rounded-lg object-contain'
              }
              sizes='(max-width: 1024px) 100vw, 42vw'
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {hasMultiple && (
        <div
          className={`flex justify-center gap-2 ${compact ? 'mt-2.5' : 'mt-3.5'}`}
        >
          {assets.map((_, index) => (
            <button
              type='button'
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`h-2 rounded-full transition-all duration-200 ${
                index === currentImageIndex
                  ? 'w-5 bg-sky-500'
                  : 'w-2 bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to image ${index + 1}`}
              aria-current={index === currentImageIndex ? 'true' : undefined}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Carousel
