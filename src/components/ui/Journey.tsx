'use client'
import { ReactNode } from 'react'
import { FaCheck } from 'react-icons/fa6'
import { motion } from 'framer-motion'

type Status = 'done' | 'current' | 'upcoming'

export type Milestone = {
  year: string
  title: string
  note: string
  icon: ReactNode
  status: Status
}

const W = 1200
const LEFT_X = 470
const RIGHT_X = 730
const STEP_Y = 210
const PAD_Y = 145

const nodeCls: Record<Status, string> = {
  done: 'border-sky-600 border-b-sky-700 bg-sky-500 text-white',
  current:
    'border-yellow-500 border-b-yellow-600 bg-yellow-300 text-gray-900 ring-4 ring-yellow-200/80',
  upcoming: 'border-gray-300 border-b-gray-400 bg-white text-gray-400',
}

type Pt = { x: number; y: number }

function geometry(n: number) {
  const pts: Pt[] = []
  for (let i = 0; i < n; i++) {
    pts.push({ x: i % 2 === 0 ? LEFT_X : RIGHT_X, y: PAD_Y + i * STEP_Y })
  }
  const H = PAD_Y * 2 + STEP_Y * (n - 1)

  const seg = (a: Pt, b: Pt) => {
    const xm = (a.x + b.x) / 2
    return ` C ${xm} ${a.y}, ${xm} ${b.y}, ${b.x} ${b.y}`
  }

  let full = `M ${pts[0].x} ${pts[0].y}`
  for (let i = 1; i < pts.length; i++) full += seg(pts[i - 1], pts[i])

  return { pts, H, full, seg }
}

function Card({ m }: { m: Milestone }) {
  const isCurrent = m.status === 'current'
  return (
    <div
      className={`tactile-card rounded-2xl border border-b-4 bg-white p-5 text-left md:p-6 ${
        isCurrent
          ? 'border-sky-300 border-b-sky-400'
          : 'border-gray-200 border-b-gray-300 hover:border-sky-200 hover:border-b-sky-300'
      }`}
    >
      <div className='flex items-center justify-between gap-2'>
        <div className='font-mono text-xs font-semibold text-gray-500'>
          {m.year}
        </div>
        {isCurrent && (
          <span className='rounded-lg bg-yellow-100 px-2.5 py-0.5 text-[11px] font-bold text-yellow-800'>
            Current
          </span>
        )}
      </div>
      <div
        className={`mt-1.5 text-base font-extrabold ${
          isCurrent ? 'text-sky-800' : 'text-gray-900'
        }`}
      >
        {m.title}
      </div>
      <p className='mt-2 text-sm leading-relaxed text-gray-600'>{m.note}</p>
    </div>
  )
}

function Node({ m, compact = false }: { m: Milestone; compact?: boolean }) {
  return (
    <div
      className={`relative flex items-center justify-center rounded-full border-2 border-b-4 ${
        compact ? 'h-11 w-11 text-base' : 'h-14 w-14 text-xl'
      } ${nodeCls[m.status]}`}
    >
      {m.icon}
      {m.status === 'done' && (
        <span className='absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-sky-600 shadow-sm'>
          <FaCheck className='h-2.5 w-2.5' aria-hidden />
        </span>
      )}
    </div>
  )
}

const Journey = ({ milestones }: { milestones: Milestone[] }) => {
  if (milestones.length === 0) return null
  const { pts, H, full, seg } = geometry(milestones.length)

  const cur = milestones.findIndex((m) => m.status === 'current')
  const doneIdx = cur === -1 ? milestones.length - 1 : cur

  let finished = `M ${pts[0].x} ${pts[0].y}`
  for (let i = 1; i <= doneIdx; i++) finished += seg(pts[i - 1], pts[i])

  return (
    <>
      {/* Desktop (lg+): airy Duolingo-style serpentine path */}
      <div
        className='relative hidden w-full lg:block'
        style={{ aspectRatio: `${W} / ${H}` }}
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio='none'
          aria-hidden='true'
          className='absolute inset-0 h-full w-full'
        >
          <path
            d={full}
            fill='none'
            stroke='#E0F2FE'
            strokeWidth={24}
            strokeLinecap='round'
          />
          <path
            d={finished}
            fill='none'
            stroke='#38BDF8'
            strokeWidth={14}
            strokeLinecap='round'
          />
        </svg>

        {milestones.map((m, i) => {
          const p = pts[i]
          const left = i % 2 === 0
          return (
            <div key={m.title}>
              <div
                className='absolute'
                style={{
                  left: `${(p.x / W) * 100}%`,
                  top: `${(p.y / H) * 100}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <Node m={m} />
              </div>

              <div
                className='absolute -translate-y-1/2'
                style={{
                  top: `${(p.y / H) * 100}%`,
                  width: '34%',
                  ...(left
                    ? { left: 0, paddingRight: '1.25rem' }
                    : { right: 0, paddingLeft: '1.25rem' }),
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <Card m={m} />
                </motion.div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Tablet & Mobile (<lg): clean vertical list with zero edge clipping */}
      <div className='relative lg:hidden'>
        <ol className='space-y-6'>
          {milestones.map((m, i) => (
            <li key={m.title} className='relative pl-16'>
              {i < milestones.length - 1 && (
                <span
                  aria-hidden
                  className='absolute -bottom-10 left-[21px] top-12 w-0.5 border-l-2 border-dashed border-sky-300'
                />
              )}
              <span className='absolute left-[22px] top-4 z-10 flex -translate-x-1/2'>
                <Node m={m} compact />
              </span>
              <Card m={m} />
            </li>
          ))}
        </ol>
      </div>
    </>
  )
}

export default Journey
