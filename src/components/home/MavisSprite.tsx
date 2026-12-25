'use client'

import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export type MavisAction =
  'wave' | 'point' | 'think' | 'thumbsup' | 'fly' | 'land'

const ACTION_CONFIG: Record<
  MavisAction,
  {
    src: string
    frameDurations: [number, number, number, number]
    label: string
  }
> = {
  wave: {
    src: '/sprites/mavis/wave-strip.webp',
    frameDurations: [210, 190, 190, 220],
    label: 'MAVIS waving cheerfully',
  },
  point: {
    src: '/sprites/mavis/point-strip.webp',
    frameDurations: [320, 260, 380, 320],
    label: 'MAVIS pointing at Padlan projects',
  },
  think: {
    src: '/sprites/mavis/think-strip.webp',
    frameDurations: [460, 420, 260, 460],
    label: 'MAVIS thinking curiously',
  },
  thumbsup: {
    src: '/sprites/mavis/thumbsup-strip.webp',
    frameDurations: [240, 220, 240, 260],
    label: 'MAVIS giving a thumbs-up',
  },
  fly: {
    src: '/sprites/mavis/fly-strip.webp',
    frameDurations: [130, 110, 110, 150],
    label: 'MAVIS flying alongside the page',
  },
  land: {
    src: '/sprites/mavis/land-strip.webp',
    frameDurations: [140, 120, 120, 180],
    label: 'MAVIS landing on the section card',
  },
}

const FALLBACK_SRC = '/sprites/mavis/master.webp'
const FRAME_COUNT = 4

let hasPreloaded = false

export function preloadHomeMavisSprites() {
  if (hasPreloaded || typeof window === 'undefined') return
  hasPreloaded = true
  Object.values(ACTION_CONFIG).forEach((item) => {
    const img = new window.Image()
    img.src = item.src
  })
}

interface MavisSpriteProps {
  action: MavisAction
  size?: number
  className?: string
  showShadow?: boolean
  shadowVisible?: boolean
  paused?: boolean
  float?: boolean
  loop?: boolean
  flipX?: boolean
}

export function MavisSprite({
  action,
  size = 84,
  className = '',
  showShadow = true,
  shadowVisible = true,
  paused = false,
  float = true,
  loop = true,
  flipX = false,
}: MavisSpriteProps) {
  const prefersReducedMotion = useReducedMotion()
  const [frame, setFrame] = useState(0)
  const [failedActions, setFailedActions] = useState<Record<string, boolean>>(
    {},
  )

  const config = ACTION_CONFIG[action]
  const useFallback = Boolean(failedActions[action])

  useEffect(() => {
    setFrame(0)
  }, [action])

  useEffect(() => {
    if (prefersReducedMotion || paused || useFallback) return
    if (!loop && frame >= FRAME_COUNT - 1) return

    const delay = config.frameDurations[frame] ?? 240
    const timer = window.setTimeout(() => {
      setFrame((prev) =>
        loop ? (prev + 1) % FRAME_COUNT : Math.min(prev + 1, FRAME_COUNT - 1),
      )
    }, delay)

    return () => window.clearTimeout(timer)
  }, [
    action,
    frame,
    config.frameDurations,
    prefersReducedMotion,
    paused,
    useFallback,
    loop,
  ])

  const shouldFloat = float && !prefersReducedMotion && !paused

  return (
    <div
      className={`relative inline-flex select-none flex-col items-center justify-center ${className}`}
      style={{ width: size, height: size + (showShadow ? 8 : 0) }}
    >
      <motion.div
        role='img'
        aria-label={config.label}
        animate={
          shouldFloat
            ? { y: [0, -4, 0], scaleX: flipX ? -1 : 1 }
            : { y: 0, scaleX: flipX ? -1 : 1 }
        }
        transition={{
          y: {
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeInOut',
          },
          scaleX: { duration: 0.14, ease: 'easeOut' },
        }}
        className='overflow-hidden'
        style={{ width: size, height: size }}
      >
        {useFallback ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={FALLBACK_SRC}
            alt=''
            width={size}
            height={size}
            draggable={false}
            className='h-full w-full object-contain'
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={config.src}
            alt=''
            width={size * FRAME_COUNT}
            height={size}
            draggable={false}
            onError={() =>
              setFailedActions((prev) => ({ ...prev, [action]: true }))
            }
            className='block max-w-none will-change-transform'
            style={{
              width: size * FRAME_COUNT,
              height: size,
              transform: `translate3d(-${frame * size}px, 0, 0)`,
            }}
          />
        )}
      </motion.div>

      {showShadow && (
        <motion.div
          aria-hidden
          animate={
            !shadowVisible
              ? { scaleX: 0.55, opacity: 0 }
              : shouldFloat
                ? { scaleX: [1, 0.84, 1], opacity: [0.18, 0.1, 0.18] }
                : { scaleX: 1, opacity: 0.15 }
          }
          transition={
            !shadowVisible
              ? { duration: 0.16, ease: 'easeOut' }
              : { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }
          }
          className='mt-0.5 h-1.5 rounded-full bg-sky-900'
          style={{ width: Math.round(size * 0.42) }}
        />
      )}
    </div>
  )
}
