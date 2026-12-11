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
const LEFT_X = 430
const RIGHT_X = 770
const STEP_Y = 230
const PAD_Y = 110

const nodeCls: Record<Status, string> = {
  done: 'border-sky-600 border-b-sky-800 bg-sky-500 text-white',
  current:
    'border-yellow-500 border-b-yellow-700 bg-yellow-300 text-gray-800 animate-pulse',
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
      className={`rounded-2xl border-2 border-b-4 px-5 py-4 text-left ${
        isCurrent
          ? 'border-sky-500 border-b-sky-700 bg-sky-50'
          : 'tactile-card border-yellow-300 border-b-yellow-400 bg-white'
      }`}
    >
      <div className='flex items-center justify-between gap-2'>
        <div className='font-mono text-[11px] font-bold uppercase tracking-widest text-gray-400'>
          {m.year}
        </div>
        {isCurrent && (
          <span className='rounded-xl border-b-2 border-yellow-500 bg-yellow-300 px-2.5 py-1 text-[10px] font-extrabold text-gray-800'>
            NOW
          </span>
        )}
      </div>
      <div
        className={`mt-1 text-base font-extrabold ${
          isCurrent ? 'text-sky-900' : 'text-gray-800'
        }`}
      >
        {m.title}
      </div>
      <p className='mt-1 text-sm leading-relaxed text-gray-600'>{m.note}</p>
    </div>
  )
}

function Node({ m }: { m: Milestone }) {
  return (
    <div
      className={`relative flex h-16 w-16 items-center justify-center rounded-full border-4 border-b-8 text-2xl ${nodeCls[m.status]}`}
    >
      {m.icon}
      {m.status === 'done' && (
        <span className='absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-sky-600 shadow'>
          <FaCheck className='h-3 w-3' aria-hidden />
        </span>
      )}
    </div>
  )
}

const Journey = ({ milestones }: { milestones: Milestone[] }) => {
  const { pts, H, full, seg } = geometry(milestones.length)

  const cur = milestones.findIndex((m) => m.status === 'current')
  const doneIdx = cur === -1 ? milestones.length - 1 : cur

  let finished = `M ${pts[0].x} ${pts[0].y}`
  for (let i = 1; i <= doneIdx; i++) finished += seg(pts[i - 1], pts[i])

  return (
    <>
      {/* Desktop: Duolingo-style serpentine path */}
      <div
        className='relative hidden w-full md:block'
        style={{ aspectRatio: `${W} / ${H}` }}
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio='none'
          className='absolute inset-0 h-full w-full'
        >
          <path
            d={full}
            fill='none'
            stroke='#E0F2FE'
            strokeWidth={44}
            strokeLinecap='round'
          />
          <path
            d={finished}
            fill='none'
            stroke='#38BDF8'
            strokeWidth={32}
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

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className='absolute'
                style={{
                  top: `${(p.y / H) * 100}%`,
                  transform: 'translateY(-50%)',
                  width: '31%',
                  ...(left
                    ? { left: 0, paddingRight: '1.5rem' }
                    : { right: 0, paddingLeft: '1.5rem' }),
                }}
              >
                <Card m={m} />
              </motion.div>
            </div>
          )
        })}
      </div>

      {/* Mobile: vertical list */}
      <div className='relative md:hidden'>
        <div className='absolute bottom-0 left-4 top-0 w-0.5 border-l-2 border-dashed border-sky-300' />
        <ol className='space-y-8'>
          {milestones.map((m) => (
            <li key={m.title} className='relative pl-14'>
              <span className='absolute left-4 top-0 flex -translate-x-1/2'>
                <Node m={m} />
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
