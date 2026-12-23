'use client'

import { ReactNode, useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion'
import {
  FaBolt,
  FaBookOpen,
  FaBrain,
  FaCheck,
  FaCheckDouble,
  FaCodeBranch,
  FaCodePullRequest,
  FaDatabase,
  FaFileLines,
  FaHandPointer,
  FaMagnifyingGlass,
  FaMicrophone,
  FaRotateRight,
  FaTriangleExclamation,
} from 'react-icons/fa6'

type ScenarioId = 'meeting' | 'rag' | 'incident'
type FlowMode = 'manual' | 'automated'

type FlowStep = {
  id: string
  role: string
  title: string
  sub: string
  manualTitle: string
  manualSub: string
  thought: string
  icon: ReactNode
  isAI?: boolean
}

type Scenario = {
  id: ScenarioId
  label: string
  badge: string
  manualMetric: string
  autoMetric: string
  manualNote: string
  steps: [FlowStep, FlowStep, FlowStep, FlowStep]
}

const SCENARIOS: Scenario[] = [
  {
    id: 'meeting',
    label: 'Meeting Notes',
    badge: 'LLM Pipeline',
    manualMetric: '~45m / meeting',
    autoMetric: '0 clicks · ready in 30s',
    manualNote:
      'Split attention during calls, then spend an hour rewriting notes.',
    steps: [
      {
        id: 'mt-1',
        role: 'Trigger',
        title: 'Call Ends',
        sub: 'Audio captured',
        manualTitle: 'Join & Type',
        manualSub: 'Split attention',
        thought:
          'Capture the raw signal automatically so humans can stay present.',
        icon: <FaMicrophone aria-hidden />,
      },
      {
        id: 'mt-2',
        role: 'Pipeline',
        title: 'Transcribe',
        sub: 'Speaker diarized',
        manualTitle: 'Messy Draft',
        manualSub: 'Missed key points',
        thought:
          'Normalize messy audio into clean, structured text before reasoning.',
        icon: <FaFileLines aria-hidden />,
      },
      {
        id: 'mt-3',
        role: 'AI Node',
        title: 'LLM Agent',
        sub: 'Extract decisions',
        manualTitle: 'Rewrite Notes',
        manualSub: 'Sort action items',
        thought:
          'LLMs push automation past rigid rules into judgment-heavy work.',
        icon: <FaBrain aria-hidden />,
        isAI: true,
      },
      {
        id: 'mt-4',
        role: 'Output',
        title: 'Action Summary',
        sub: 'Notes + owners',
        manualTitle: 'Send Follow-Up',
        manualSub: 'Email manually',
        thought:
          'Structured notes and next steps land ready to review in seconds.',
        icon: <FaCheckDouble aria-hidden />,
      },
    ],
  },
  {
    id: 'rag',
    label: 'Ask Your Data',
    badge: 'RAG Agent',
    manualMetric: '~30m / question',
    autoMetric: '< 3s · grounded answer',
    manualNote:
      'Dig through scattered docs, ping teammates, and piece together half-answers.',
    steps: [
      {
        id: 'rag-1',
        role: 'Query',
        title: 'User Question',
        sub: 'Plain language',
        manualTitle: 'Search Docs',
        manualSub: '10+ open tabs',
        thought:
          'Start from how people naturally ask, not how databases are structured.',
        icon: <FaMagnifyingGlass aria-hidden />,
      },
      {
        id: 'rag-2',
        role: 'Retrieval',
        title: 'Fetch Context',
        sub: 'Hybrid + vector',
        manualTitle: 'Ping Teammates',
        manualSub: 'Wait on replies',
        thought:
          'Pull the exact source records first so the model never guesses.',
        icon: <FaDatabase aria-hidden />,
      },
      {
        id: 'rag-3',
        role: 'AI Node',
        title: 'LLM Reasoning',
        sub: 'Synthesize facts',
        manualTitle: 'Cross-Check',
        manualSub: 'Reconcile versions',
        thought:
          'Let the LLM reason strictly over verified context, never thin air.',
        icon: <FaBrain aria-hidden />,
        isAI: true,
      },
      {
        id: 'rag-4',
        role: 'Output',
        title: 'Cited Answer',
        sub: 'Sources attached',
        manualTitle: 'Piece Together',
        manualSub: 'Hope it is current',
        thought:
          'Every answer links back to its source so humans can trust and verify.',
        icon: <FaBookOpen aria-hidden />,
      },
    ],
  },
  {
    id: 'incident',
    label: 'Incident Triage',
    badge: 'Self-Healing Ops',
    manualMetric: '~2 hrs / incident',
    autoMetric: 'Instant · root cause + PR',
    manualNote:
      'Users report the bug first, then engineers spend hours grepping logs.',
    steps: [
      {
        id: 'inc-1',
        role: 'Trigger',
        title: 'Error Spike',
        sub: 'Telemetry alert',
        manualTitle: 'User Reports',
        manualSub: 'Bug found late',
        thought:
          'Catch anomalies directly from live telemetry before users feel them.',
        icon: <FaTriangleExclamation aria-hidden />,
      },
      {
        id: 'inc-2',
        role: 'Pipeline',
        title: 'Correlate Logs',
        sub: 'Traces + diff',
        manualTitle: 'Grep Logs',
        manualSub: 'Jump across tools',
        thought:
          'Gather traces, recent deploys, and affected paths into one clean flow.',
        icon: <FaCodeBranch aria-hidden />,
      },
      {
        id: 'inc-3',
        role: 'AI Node',
        title: 'LLM Root-Cause',
        sub: 'Pinpoint culprit',
        manualTitle: 'Guess Cause',
        manualSub: 'Trial & error',
        thought:
          'Pair structured system context with AI reasoning to narrow the cause fast.',
        icon: <FaBrain aria-hidden />,
        isAI: true,
      },
      {
        id: 'inc-4',
        role: 'Output',
        title: 'Alert + Fix PR',
        sub: 'Ready to review',
        manualTitle: 'Patch & Writeup',
        manualSub: 'Manual postmortem',
        thought:
          'Engineers review a concrete fix instead of starting from a blank page.',
        icon: <FaCodePullRequest aria-hidden />,
      },
    ],
  },
]

const MANUAL_OFFSETS = [
  { y: -8, rotate: -1.6 },
  { y: 10, rotate: 1.5 },
  { y: -6, rotate: -1.2 },
  { y: 8, rotate: 1.4 },
]

function HorizontalWire({
  mode,
  active,
  passed,
  reducedMotion,
}: {
  mode: FlowMode
  active: boolean
  passed: boolean
  reducedMotion: boolean
}) {
  const isAuto = mode === 'automated'
  return (
    <div
      className='relative hidden h-8 w-full items-center justify-center lg:flex'
      aria-hidden='true'
    >
      <svg
        viewBox='0 0 44 24'
        className='h-6 w-full overflow-visible'
        fill='none'
      >
        {isAuto ? (
          <>
            <line
              x1='0'
              y1='12'
              x2='44'
              y2='12'
              stroke='#BAE6FD'
              strokeWidth='3'
              strokeLinecap='round'
            />
            <motion.line
              x1='0'
              y1='12'
              x2='44'
              y2='12'
              stroke='#0EA5E9'
              strokeWidth='3'
              strokeLinecap='round'
              initial={false}
              animate={{ pathLength: passed || active ? 1 : 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.35,
                ease: 'easeOut',
              }}
            />
            {active && !reducedMotion && (
              <motion.circle
                cy='12'
                r='4.5'
                fill='#0EA5E9'
                stroke='#FFFFFF'
                strokeWidth='2'
                initial={{ cx: 2, opacity: 0.4 }}
                animate={{ cx: 42, opacity: [0.6, 1, 0.9] }}
                transition={{ duration: 0.65, ease: 'easeInOut' }}
              />
            )}
          </>
        ) : (
          <path
            d='M 2 12 C 14 4, 30 20, 42 12'
            stroke='#D1D5DB'
            strokeWidth='2'
            strokeDasharray='4 4'
            strokeLinecap='round'
          />
        )}
      </svg>
    </div>
  )
}

function VerticalWire({
  mode,
  active,
  passed,
  reducedMotion,
}: {
  mode: FlowMode
  active: boolean
  passed: boolean
  reducedMotion: boolean
}) {
  const isAuto = mode === 'automated'
  return (
    <div
      className='flex h-8 w-full items-center justify-center lg:hidden'
      aria-hidden='true'
    >
      <svg viewBox='0 0 24 32' className='h-8 w-6 overflow-visible' fill='none'>
        {isAuto ? (
          <>
            <line
              x1='12'
              y1='0'
              x2='12'
              y2='32'
              stroke='#BAE6FD'
              strokeWidth='3'
              strokeLinecap='round'
            />
            <motion.line
              x1='12'
              y1='0'
              x2='12'
              y2='32'
              stroke='#0EA5E9'
              strokeWidth='3'
              strokeLinecap='round'
              initial={false}
              animate={{ pathLength: passed || active ? 1 : 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.35,
                ease: 'easeOut',
              }}
            />
            {active && !reducedMotion && (
              <motion.circle
                cx='12'
                r='4.5'
                fill='#0EA5E9'
                stroke='#FFFFFF'
                strokeWidth='2'
                initial={{ cy: 2, opacity: 0.4 }}
                animate={{ cy: 30, opacity: [0.6, 1, 0.9] }}
                transition={{ duration: 0.65, ease: 'easeInOut' }}
              />
            )}
          </>
        ) : (
          <line
            x1='12'
            y1='2'
            x2='12'
            y2='30'
            stroke='#D1D5DB'
            strokeWidth='2'
            strokeDasharray='4 4'
            strokeLinecap='round'
          />
        )}
      </svg>
    </div>
  )
}

const ThinkingFlow = () => {
  const prefersReducedMotion = useReducedMotion() ?? false
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.3 })

  const [scenarioId, setScenarioId] = useState<ScenarioId>('meeting')
  const [mode, setMode] = useState<FlowMode>('manual')
  const [hasInteracted, setHasInteracted] = useState(false)
  const [activeStep, setActiveStep] = useState(0)
  const [hoveredStep, setHoveredStep] = useState<number | null>(null)
  const [pinnedStep, setPinnedStep] = useState<number | null>(null)

  const scenario =
    SCENARIOS.find((item) => item.id === scenarioId) ?? SCENARIOS[0]

  // Respect reduced motion immediately without waiting for scroll
  useEffect(() => {
    if (prefersReducedMotion && !hasInteracted) {
      setMode('automated')
    }
  }, [prefersReducedMotion, hasInteracted])

  // One-time entrance demonstration: snap from manual friction into clean flow
  useEffect(() => {
    if (prefersReducedMotion || hasInteracted || !isInView) return
    const timer = window.setTimeout(() => {
      setMode('automated')
      setActiveStep(0)
    }, 950)
    return () => window.clearTimeout(timer)
  }, [isInView, prefersReducedMotion, hasInteracted])

  // Gentle pulse across nodes while running
  useEffect(() => {
    if (prefersReducedMotion || hoveredStep !== null || pinnedStep !== null) {
      return
    }
    const intervalMs = mode === 'automated' ? 1450 : 1700
    const id = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % scenario.steps.length)
    }, intervalMs)
    return () => window.clearInterval(id)
  }, [
    mode,
    prefersReducedMotion,
    hoveredStep,
    pinnedStep,
    scenario.steps.length,
  ])

  const inspectedIndex = pinnedStep ?? hoveredStep ?? activeStep
  const inspectedStep = scenario.steps[inspectedIndex]
  const isAuto = mode === 'automated'

  const handleSelectScenario = (id: ScenarioId) => {
    setHasInteracted(true)
    setScenarioId(id)
    setPinnedStep(null)
    setActiveStep(0)
  }

  const handleToggleMode = (nextMode: FlowMode) => {
    setHasInteracted(true)
    setMode(nextMode)
    setPinnedStep(null)
    setActiveStep(0)
  }

  const handleNodeClick = (index: number) => {
    setHasInteracted(true)
    setPinnedStep((prev) => (prev === index ? null : index))
    setActiveStep(index)
  }

  return (
    <div ref={containerRef} className='mt-10'>
      {/* Controls Row: Scenario Tabs + Mode Switch */}
      <div className='flex flex-col justify-between gap-4 md:flex-row md:items-center'>
        <div
          role='group'
          aria-label='Select workflow scenario'
          className='flex flex-wrap items-center gap-2.5'
        >
          {SCENARIOS.map((item) => {
            const selected = item.id === scenarioId
            return (
              <button
                key={item.id}
                type='button'
                aria-pressed={selected}
                onClick={() => handleSelectScenario(item.id)}
                className={`pill-btn px-4 py-2.5 ${
                  selected ? 'pill-btn-primary' : 'pill-btn-neutral'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        <div
          role='group'
          aria-label='Toggle manual or automated workflow'
          className='flex items-center gap-2.5'
        >
          <button
            type='button'
            aria-pressed={!isAuto}
            onClick={() => handleToggleMode('manual')}
            className={`pill-btn px-4 py-2.5 ${
              !isAuto ? 'pill-btn-accent' : 'pill-btn-neutral'
            }`}
          >
            <FaHandPointer size={11} aria-hidden />
            Manual
          </button>
          <button
            type='button'
            aria-pressed={isAuto}
            onClick={() => handleToggleMode('automated')}
            className={`pill-btn px-4 py-2.5 ${
              isAuto ? 'pill-btn-primary' : 'pill-btn-secondary'
            }`}
          >
            <FaBolt size={11} aria-hidden />
            Automated
          </button>
        </div>
      </div>

      {/* Interactive Tactile Workflow Canvas */}
      <div
        className={`relative mt-6 overflow-hidden rounded-3xl border border-b-4 transition-colors duration-300 ${
          isAuto
            ? 'border-sky-200 border-b-sky-300 bg-sky-50/70'
            : 'border-gray-200 border-b-gray-300 bg-gray-50'
        }`}
      >
        {/* Subtle crisp dot-grid canvas */}
        <svg
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 h-full w-full'
        >
          <defs>
            <pattern
              id='thinking-flow-dots'
              width='22'
              height='22'
              patternUnits='userSpaceOnUse'
            >
              <circle
                cx='2'
                cy='2'
                r='1.2'
                fill={isAuto ? '#BAE6FD' : '#D1D5DB'}
              />
            </pattern>
          </defs>
          <rect width='100%' height='100%' fill='url(#thinking-flow-dots)' />
        </svg>

        <div className='relative z-10 p-6 md:p-8 lg:p-10'>
          {/* Canvas Top Status Bar */}
          <div className='flex flex-wrap items-center justify-between gap-3'>
            <div className='flex flex-wrap items-center gap-2.5'>
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold ${
                  isAuto
                    ? 'bg-sky-100 text-sky-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}
              >
                {isAuto ? (
                  <>
                    <FaBolt size={10} aria-hidden />
                    {scenario.badge}
                  </>
                ) : (
                  <>
                    <FaRotateRight size={10} aria-hidden />
                    Manual Loop
                  </>
                )}
              </span>
              <span className='font-mono text-xs font-semibold text-gray-500'>
                {isAuto ? '4-node flow' : 'Repeated by hand'}
              </span>
            </div>

            <div className='flex items-center gap-2.5'>
              <span
                className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${
                  isAuto ? 'bg-white text-sky-700' : 'bg-white text-gray-600'
                }`}
              >
                {isAuto ? scenario.autoMetric : scenario.manualMetric}
              </span>
            </div>
          </div>

          {/* 4-Node Connected Pipeline */}
          <div className='mt-8 flex flex-col lg:grid lg:grid-cols-[1fr_44px_1fr_44px_1fr_44px_1fr] lg:items-center'>
            {scenario.steps.map((step, idx) => {
              const isActive = inspectedIndex === idx
              const isPassed = isAuto && idx < inspectedIndex
              const offset = MANUAL_OFFSETS[idx]
              const isAINode = isAuto && Boolean(step.isAI)

              return (
                <div key={`${scenario.id}-${step.id}`} className='contents'>
                  <motion.div
                    layout={!prefersReducedMotion}
                    initial={false}
                    animate={
                      isAuto || prefersReducedMotion
                        ? {
                            y: 0,
                            rotate: 0,
                            scale: isActive && isAuto ? 1.02 : 1,
                          }
                        : { y: offset.y, rotate: offset.rotate, scale: 1 }
                    }
                    transition={{
                      type: 'spring',
                      stiffness: 280,
                      damping: 24,
                    }}
                    className='relative'
                  >
                    <button
                      type='button'
                      onClick={() => handleNodeClick(idx)}
                      onMouseEnter={() => setHoveredStep(idx)}
                      onMouseLeave={() => setHoveredStep(null)}
                      onFocus={() => setHoveredStep(idx)}
                      onBlur={() => setHoveredStep(null)}
                      aria-pressed={pinnedStep === idx}
                      className={`group relative flex w-full flex-col rounded-2xl border border-b-4 bg-white p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 lg:p-5 ${
                        isAuto
                          ? isActive
                            ? isAINode
                              ? 'border-yellow-400 border-b-yellow-500'
                              : 'border-sky-400 border-b-sky-500'
                            : isAINode
                              ? 'border-yellow-200 border-b-yellow-300 hover:border-yellow-300'
                              : 'border-sky-200 border-b-sky-300 hover:border-sky-300'
                          : isActive
                            ? 'border-dashed border-gray-400 border-b-gray-500'
                            : 'border-dashed border-gray-300 border-b-gray-400 hover:border-gray-400'
                      }`}
                    >
                      {/* n8n-style Left / Right Port Dots (Desktop) */}
                      {idx > 0 && (
                        <span
                          aria-hidden='true'
                          className={`absolute -left-1.5 top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full border-2 bg-white lg:block ${
                            isAuto
                              ? isActive || isPassed
                                ? 'border-sky-500'
                                : 'border-sky-300'
                              : 'border-gray-300'
                          }`}
                        />
                      )}
                      {idx < scenario.steps.length - 1 && (
                        <span
                          aria-hidden='true'
                          className={`absolute -right-1.5 top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full border-2 bg-white lg:block ${
                            isAuto
                              ? isPassed || isActive
                                ? 'border-sky-500'
                                : 'border-sky-300'
                              : 'border-gray-300'
                          }`}
                        />
                      )}

                      {/* Top Row: Step Icon + Step Index / Check */}
                      <div className='flex items-center justify-between gap-2'>
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm transition-colors ${
                            isAuto
                              ? isAINode
                                ? 'bg-yellow-100 text-yellow-800'
                                : isActive
                                  ? 'bg-sky-500 text-white'
                                  : 'bg-sky-50 text-sky-600'
                              : 'bg-gray-100 text-gray-500'
                          }`}
                        >
                          {isAuto ? step.icon : <FaHandPointer aria-hidden />}
                        </div>

                        <div className='flex items-center gap-1.5'>
                          {isPassed ? (
                            <span
                              className='flex h-5 w-5 items-center justify-center rounded-full bg-sky-100 text-sky-600'
                              aria-label='Completed step'
                            >
                              <FaCheck size={9} aria-hidden />
                            </span>
                          ) : (
                            <span className='font-mono text-[11px] font-bold text-gray-400'>
                              0{idx + 1}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Role Badge */}
                      <div className='mt-3.5'>
                        <span
                          className={`inline-block rounded-md px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                            isAuto
                              ? isAINode
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-sky-50 text-sky-700'
                              : 'bg-gray-100 text-gray-500'
                          }`}
                        >
                          {isAuto ? step.role : 'Human'}
                        </span>
                      </div>

                      {/* Title & Micro Subtext */}
                      <div className='mt-2 text-sm font-extrabold leading-snug text-gray-900'>
                        {isAuto ? step.title : step.manualTitle}
                      </div>
                      <div className='mt-1 font-mono text-xs text-gray-500'>
                        {isAuto ? step.sub : step.manualSub}
                      </div>
                    </button>
                  </motion.div>

                  {/* Connector between nodes */}
                  {idx < scenario.steps.length - 1 && (
                    <>
                      <HorizontalWire
                        mode={mode}
                        active={isAuto && inspectedIndex === idx}
                        passed={isAuto && inspectedIndex > idx}
                        reducedMotion={prefersReducedMotion}
                      />
                      <VerticalWire
                        mode={mode}
                        active={isAuto && inspectedIndex === idx}
                        passed={isAuto && inspectedIndex > idx}
                        reducedMotion={prefersReducedMotion}
                      />
                    </>
                  )}
                </div>
              )
            })}
          </div>

          {/* Live Anatomy Annotation Strip */}
          <div
            className={`mt-8 flex flex-col justify-between gap-4 border-t pt-5 sm:flex-row sm:items-center ${
              isAuto ? 'border-sky-200/70' : 'border-gray-200'
            }`}
          >
            <div className='min-h-[2.75rem] flex-1 sm:min-h-[1.75rem]'>
              <AnimatePresence mode='wait'>
                {isAuto ? (
                  <motion.div
                    key={`auto-${scenario.id}-${inspectedIndex}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
                    className='flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-sm leading-relaxed text-gray-700'
                  >
                    <span className='font-mono text-xs font-bold uppercase tracking-wider text-sky-700'>
                      0{inspectedIndex + 1} · {inspectedStep.role}
                    </span>
                    <span>{inspectedStep.thought}</span>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`manual-${scenario.id}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
                    className='flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-sm leading-relaxed text-gray-600'
                  >
                    <span className='font-mono text-xs font-bold uppercase tracking-wider text-yellow-800'>
                      Friction
                    </span>
                    <span>{scenario.manualNote}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {!isAuto ? (
              <button
                type='button'
                onClick={() => handleToggleMode('automated')}
                className='pill-btn pill-btn-primary shrink-0 self-start px-4 py-2 sm:self-auto'
              >
                <FaBolt size={10} aria-hidden />
                Automate This
              </button>
            ) : (
              <span className='shrink-0 font-mono text-[11px] font-medium text-gray-400'>
                Tap any node to inspect
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ThinkingFlow
