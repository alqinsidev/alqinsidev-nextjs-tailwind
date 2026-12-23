'use client'

import { Fragment, ReactNode, useEffect, useId, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import {
  FaArrowRight,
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
    autoMetric: 'Ready in 30s',
    manualNote:
      'Taking notes splits attention during calls, then takes another ~45m to clean up.',
    steps: [
      {
        id: 'mt-1',
        role: 'Trigger',
        title: 'Call Ends',
        sub: 'Audio captured',
        manualTitle: 'Join & Type',
        manualSub: 'Split attention',
        thought: 'Record the call automatically so nobody has to take notes.',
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
          'Turn raw audio into speaker-labeled text before any model sees it.',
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
          "Extract decisions and action items that simple rules can't catch.",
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
          'Deliver structured notes and owners right after the call ends.',
        icon: <FaCheckDouble aria-hidden />,
      },
    ],
  },
  {
    id: 'rag',
    label: 'Ask Your Data',
    badge: 'RAG Pipeline',
    manualMetric: '~30m / question',
    autoMetric: '< 3s cited answer',
    manualNote:
      'Searching scattered docs, pinging teammates, and stitching half-answers together.',
    steps: [
      {
        id: 'rag-1',
        role: 'Query',
        title: 'User Question',
        sub: 'Plain language',
        manualTitle: 'Search Docs',
        manualSub: '10+ open tabs',
        thought:
          'Accept plain-language questions instead of forcing filters or SQL.',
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
          'Retrieve the exact source records first so the model has real evidence.',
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
          'Pass only retrieved records to the model so answers stay grounded.',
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
        thought: 'Attach source links to every answer so anyone can verify it.',
        icon: <FaBookOpen aria-hidden />,
      },
    ],
  },
  {
    id: 'incident',
    label: 'Incident Triage',
    badge: 'Incident Flow',
    manualMetric: '~2 hrs / incident',
    autoMetric: '~2m draft Fix PR',
    manualNote:
      'Users report bugs first, then engineers spend hours digging through logs.',
    steps: [
      {
        id: 'inc-1',
        role: 'Trigger',
        title: 'Error Spike',
        sub: 'Telemetry alert',
        manualTitle: 'User Reports',
        manualSub: 'Bug found late',
        thought: 'Trigger from live telemetry as soon as error rates jump.',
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
          'Pull stack traces, recent deploys, and affected endpoints into one payload.',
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
          'Compare the traces against recent diffs to narrow down the likely cause.',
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
          "Send the alert with a draft fix PR so engineers don't start from scratch.",
        icon: <FaCodePullRequest aria-hidden />,
      },
    ],
  },
]

const MANUAL_PREVIEW_MS = 1800
const STEP_ADVANCE_MS = 1100

function HorizontalWire({
  mode,
  filled,
  pulsing,
  pulseKey,
  reducedMotion,
}: {
  mode: FlowMode
  filled: boolean
  pulsing: boolean
  pulseKey: string
  reducedMotion: boolean
}) {
  const isAuto = mode === 'automated'
  const leftPortCls = isAuto
    ? filled
      ? 'border-sky-500'
      : 'border-sky-300'
    : 'border-gray-400'
  const rightPortCls = isAuto
    ? filled && !pulsing
      ? 'border-sky-500'
      : filled
        ? 'border-sky-400'
        : 'border-sky-300'
    : 'border-gray-400'

  return (
    <div
      className='relative z-20 hidden h-6 w-[44px] items-center lg:flex'
      aria-hidden='true'
    >
      {isAuto ? (
        <span className='block h-[3px] w-full bg-sky-200' />
      ) : (
        <span className='block h-0 w-full border-t-2 border-dashed border-gray-300' />
      )}

      {isAuto && (
        <span className='pointer-events-none absolute inset-0 flex items-center'>
          <motion.span
            className='block h-[3px] w-full origin-left bg-sky-500 will-change-transform'
            initial={{ scaleX: reducedMotion ? 1 : 0 }}
            animate={{ scaleX: filled ? 1 : 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.75,
              ease: 'easeOut',
            }}
          />
        </span>
      )}

      <span
        className={`absolute -left-[5px] top-1/2 z-10 h-[10px] w-[10px] -translate-y-1/2 rounded-full border-[2.5px] bg-white transition-colors duration-300 ${leftPortCls}`}
      />
      <span
        className={`absolute -right-[5px] top-1/2 z-10 h-[10px] w-[10px] -translate-y-1/2 rounded-full border-[2.5px] bg-white transition-colors duration-300 ${rightPortCls}`}
      />

      {isAuto && pulsing && !reducedMotion && (
        <span className='pointer-events-none absolute inset-0 z-20 flex items-center'>
          <motion.span
            key={pulseKey}
            className='block h-2.5 w-2.5 rounded-full border-2 border-white bg-sky-500 will-change-transform'
            initial={{ x: -5, opacity: 0 }}
            animate={{ x: 39, opacity: [0, 1, 1, 0] }}
            transition={{ duration: 0.95, ease: 'easeInOut' }}
          />
        </span>
      )}
    </div>
  )
}

function VerticalWire({
  mode,
  filled,
  pulsing,
  pulseKey,
  reducedMotion,
}: {
  mode: FlowMode
  filled: boolean
  pulsing: boolean
  pulseKey: string
  reducedMotion: boolean
}) {
  const isAuto = mode === 'automated'
  const topPortCls = isAuto
    ? filled
      ? 'border-sky-500'
      : 'border-sky-300'
    : 'border-gray-400'
  const bottomPortCls = isAuto
    ? filled && !pulsing
      ? 'border-sky-500'
      : filled
        ? 'border-sky-400'
        : 'border-sky-300'
    : 'border-gray-400'

  return (
    <div
      className='relative z-20 mx-auto flex h-8 w-6 justify-center lg:hidden'
      aria-hidden='true'
    >
      {isAuto ? (
        <span className='block h-full w-[3px] bg-sky-200' />
      ) : (
        <span className='block h-full w-0 border-l-2 border-dashed border-gray-300' />
      )}

      {isAuto && (
        <span className='pointer-events-none absolute inset-0 flex justify-center'>
          <motion.span
            className='block h-full w-[3px] origin-top bg-sky-500 will-change-transform'
            initial={{ scaleY: reducedMotion ? 1 : 0 }}
            animate={{ scaleY: filled ? 1 : 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.75,
              ease: 'easeOut',
            }}
          />
        </span>
      )}

      <span
        className={`absolute -top-[5px] left-1/2 z-10 h-[10px] w-[10px] -translate-x-1/2 rounded-full border-[2.5px] bg-white transition-colors duration-300 ${topPortCls}`}
      />
      <span
        className={`absolute -bottom-[5px] left-1/2 z-10 h-[10px] w-[10px] -translate-x-1/2 rounded-full border-[2.5px] bg-white transition-colors duration-300 ${bottomPortCls}`}
      />

      {isAuto && pulsing && !reducedMotion && (
        <span className='pointer-events-none absolute inset-0 z-20 flex justify-center'>
          <motion.span
            key={pulseKey}
            className='block h-2.5 w-2.5 rounded-full border-2 border-white bg-sky-500 will-change-transform'
            initial={{ y: -5, opacity: 0 }}
            animate={{ y: 27, opacity: [0, 1, 1, 0] }}
            transition={{ duration: 0.95, ease: 'easeInOut' }}
          />
        </span>
      )}
    </div>
  )
}

const ThinkingFlow = () => {
  const prefersReducedMotion = useReducedMotion() ?? false
  const patternId = useId()
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.1 })

  const [scenarioId, setScenarioId] = useState<ScenarioId>('meeting')
  const [mode, setMode] = useState<FlowMode>('manual')
  const [autoPlayPending, setAutoPlayPending] = useState(true)
  const [triggeredByUser, setTriggeredByUser] = useState(false)
  const [runId, setRunId] = useState(0)
  // In Automated mode: steps 0..3 execute sequentially once, then settle at 3 (complete)
  const [execStep, setExecStep] = useState(0)
  const [selectedStep, setSelectedStep] = useState<number | null>(null)

  const scenario =
    SCENARIOS.find((item) => item.id === scenarioId) ?? SCENARIOS[0]
  const isAuto = mode === 'automated'
  const canAutoPlay = isInView || triggeredByUser

  // Respect reduced motion immediately without scroll wait or timed animations
  useEffect(() => {
    if (prefersReducedMotion && autoPlayPending) {
      setMode('automated')
      setAutoPlayPending(false)
      setExecStep(3)
    }
  }, [prefersReducedMotion, autoPlayPending])

  // Phase 1: show Manual clearly, then transition cleanly to Automated
  useEffect(() => {
    if (
      prefersReducedMotion ||
      !canAutoPlay ||
      !autoPlayPending ||
      mode !== 'manual'
    ) {
      return
    }
    const timer = window.setTimeout(() => {
      setMode('automated')
      setAutoPlayPending(false)
      setExecStep(0)
    }, MANUAL_PREVIEW_MS)
    return () => window.clearTimeout(timer)
  }, [canAutoPlay, prefersReducedMotion, autoPlayPending, mode, runId])

  // Phase 2: once in Automated, run the pipeline once left-to-right (0 -> 1 -> 2 -> 3) and settle cleanly
  useEffect(() => {
    if (mode !== 'automated') return
    if (prefersReducedMotion) {
      setExecStep(3)
      return
    }
    if (execStep >= scenario.steps.length - 1) return

    const timer = window.setTimeout(() => {
      setExecStep((prev) => Math.min(prev + 1, scenario.steps.length - 1))
    }, STEP_ADVANCE_MS)
    return () => window.clearTimeout(timer)
  }, [mode, execStep, runId, prefersReducedMotion, scenario.steps.length])

  const inspectedIndex = selectedStep ?? execStep
  const inspectedStep = scenario.steps[inspectedIndex]
  const showAutoProgress =
    !isAuto && canAutoPlay && autoPlayPending && !prefersReducedMotion
  const announceLive = selectedStep !== null || (!autoPlayPending && !isAuto)

  const handleSelectScenario = (id: ScenarioId) => {
    if (id === scenarioId) return
    setTriggeredByUser(true)
    setScenarioId(id)
    setSelectedStep(null)
    if (prefersReducedMotion) {
      setMode('automated')
      setExecStep(3)
      return
    }
    setMode('manual')
    setExecStep(0)
    setAutoPlayPending(true)
    setRunId((prev) => prev + 1)
  }

  const handleToggleMode = (nextMode: FlowMode) => {
    if (nextMode === mode) return
    setTriggeredByUser(true)
    setAutoPlayPending(false)
    setSelectedStep(null)
    setMode(nextMode)
    setExecStep(nextMode === 'automated' && prefersReducedMotion ? 3 : 0)
    if (nextMode === 'automated') {
      setRunId((prev) => prev + 1)
    }
  }

  const handleReplay = () => {
    if (prefersReducedMotion) return
    setTriggeredByUser(true)
    setSelectedStep(null)
    setExecStep(0)
    setMode('manual')
    setAutoPlayPending(true)
    setRunId((prev) => prev + 1)
  }

  const handleNodeClick = (index: number) => {
    if (!isAuto) {
      handleToggleMode('automated')
      return
    }
    setSelectedStep(index)
  }

  return (
    <div ref={containerRef} className='mt-10'>
      {/* Controls Row: Scenario Tabs + Manual -> Automated Switch */}
      <div className='flex flex-col justify-between gap-5 md:flex-row md:items-end'>
        <div>
          <p className='mb-2 font-mono text-[11px] font-bold uppercase tracking-widest text-gray-500'>
            Workflow
          </p>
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
        </div>

        <div>
          <p className='mb-2 font-mono text-[11px] font-bold uppercase tracking-widest text-gray-500 md:text-right'>
            Compare
          </p>
          <div
            role='group'
            aria-label='Compare manual and automated workflow'
            className='flex flex-wrap items-center gap-2'
          >
            <button
              type='button'
              aria-pressed={!isAuto}
              onClick={() => handleToggleMode('manual')}
              className={`pill-btn px-4 py-2.5 ${
                !isAuto ? 'pill-btn-dark' : 'pill-btn-neutral'
              }`}
            >
              <FaHandPointer size={11} aria-hidden />
              Manual
            </button>
            <FaArrowRight
              size={11}
              aria-hidden
              className={isAuto ? 'text-sky-500' : 'text-gray-500'}
            />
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
      </div>

      {/* Interactive Tactile Workflow Canvas */}
      <div
        className={`relative mt-6 overflow-hidden rounded-3xl border border-b-4 transition-colors duration-300 ${
          isAuto
            ? 'border-sky-200 border-b-sky-300 bg-sky-50/70'
            : 'border-gray-200 border-b-gray-300 bg-gray-50'
        }`}
      >
        {/* Smooth top progress rail while previewing Manual before transition */}
        {showAutoProgress && (
          <motion.div
            key={`progress-${scenario.id}-${runId}`}
            aria-hidden='true'
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: MANUAL_PREVIEW_MS / 1000, ease: 'linear' }}
            className='absolute inset-x-0 top-0 z-20 h-1 origin-left bg-sky-400'
          />
        )}

        {/* Crisp static dot-grid background */}
        <svg
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 h-full w-full'
        >
          <defs>
            <pattern
              id={patternId}
              width='22'
              height='22'
              patternUnits='userSpaceOnUse'
            >
              <circle cx='2' cy='2' r='1.2' fill='#CBD5E1' opacity='0.6' />
            </pattern>
          </defs>
          <rect width='100%' height='100%' fill={`url(#${patternId})`} />
        </svg>

        <div className='relative z-10 p-6 md:p-8 lg:p-10'>
          {/* Canvas Top Status & Before -> After Metric Bar */}
          <div className='flex min-h-[2.25rem] flex-wrap items-center justify-between gap-3'>
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition-colors duration-300 ${
                isAuto
                  ? 'bg-sky-100 text-sky-800'
                  : 'bg-gray-200/90 text-gray-800'
              }`}
            >
              {isAuto ? (
                <>
                  <FaBolt size={10} aria-hidden />
                  After · {scenario.badge}
                </>
              ) : (
                <>
                  <FaHandPointer size={10} aria-hidden />
                  Before · Manual Loop
                </>
              )}
            </span>

            {/* Before -> After Metric Comparison Pill */}
            <div className='flex flex-wrap items-center gap-2 rounded-xl bg-white px-3 py-1.5 font-mono text-xs'>
              <span
                className={
                  isAuto
                    ? 'text-gray-500 line-through'
                    : 'font-bold text-gray-700'
                }
              >
                {scenario.manualMetric}
              </span>
              {isAuto && (
                <span className='inline-flex items-center gap-1.5 font-bold text-sky-700'>
                  <FaArrowRight
                    size={10}
                    aria-hidden
                    className='text-sky-500'
                  />
                  {scenario.autoMetric}
                </span>
              )}
            </div>
          </div>

          {/* 4-Node Connected Pipeline */}
          <div className='mx-auto mt-8 flex max-w-lg flex-col lg:grid lg:max-w-none lg:grid-cols-[1fr_44px_1fr_44px_1fr_44px_1fr] lg:items-center'>
            {scenario.steps.map((step, idx) => {
              const isReached = isAuto && idx <= execStep
              const isHighlighted = isAuto && inspectedIndex === idx
              const isCompleted = isAuto && idx < execStep
              const isAINode = isAuto && Boolean(step.isAI)

              return (
                <Fragment key={`${scenario.id}-${step.id}`}>
                  <div className='relative z-10 h-full'>
                    <button
                      type='button'
                      onClick={() => handleNodeClick(idx)}
                      aria-pressed={isAuto ? isHighlighted : undefined}
                      className={`group relative flex h-full w-full flex-col rounded-2xl border border-b-4 bg-white p-4 text-left transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 lg:p-5 ${
                        isAuto
                          ? isHighlighted
                            ? isAINode
                              ? 'border-yellow-400 border-b-yellow-500'
                              : 'border-sky-400 border-b-sky-500'
                            : isAINode
                              ? 'border-yellow-200 border-b-yellow-300 hover:border-yellow-300'
                              : isReached
                                ? 'border-sky-200 border-b-sky-300 hover:border-sky-300'
                                : 'border-gray-200 border-b-gray-300 hover:border-sky-300'
                          : 'border-dashed border-gray-300 border-b-gray-400 hover:border-gray-400'
                      }`}
                    >
                      {/* Top Row: Step Icon + Step Index / Check */}
                      <div className='flex items-center justify-between gap-2'>
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm transition-colors duration-300 ${
                            isAuto
                              ? isAINode
                                ? 'bg-yellow-100 text-yellow-800'
                                : isHighlighted
                                  ? 'bg-sky-500 text-white'
                                  : 'bg-sky-50 text-sky-600'
                              : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {isAuto ? step.icon : <FaHandPointer aria-hidden />}
                        </div>

                        <div className='flex items-center gap-1.5'>
                          {isCompleted ? (
                            <span className='flex h-5 w-5 items-center justify-center rounded-full bg-sky-100 text-sky-600'>
                              <FaCheck size={9} aria-hidden />
                              <span className='sr-only'>Completed step</span>
                            </span>
                          ) : (
                            <span className='font-mono text-[11px] font-bold text-gray-500'>
                              0{idx + 1}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Role Badge */}
                      <div className='mt-3.5'>
                        <span
                          className={`inline-block rounded-md px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors duration-300 ${
                            isAuto
                              ? isAINode
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-sky-50 text-sky-700'
                              : 'bg-gray-100 text-gray-600'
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
                  </div>

                  {/* Connector between nodes */}
                  {idx < scenario.steps.length - 1 && (
                    <>
                      <HorizontalWire
                        mode={mode}
                        filled={isAuto && execStep >= idx}
                        pulsing={isAuto && execStep === idx}
                        pulseKey={`${scenario.id}-${runId}-${idx}`}
                        reducedMotion={prefersReducedMotion}
                      />
                      <VerticalWire
                        mode={mode}
                        filled={isAuto && execStep >= idx}
                        pulsing={isAuto && execStep === idx}
                        pulseKey={`${scenario.id}-${runId}-${idx}`}
                        reducedMotion={prefersReducedMotion}
                      />
                    </>
                  )}
                </Fragment>
              )
            })}
          </div>

          {/* Live Anatomy Annotation Strip */}
          <div
            className={`mt-8 flex flex-col justify-between gap-4 border-t pt-5 transition-colors duration-300 sm:flex-row sm:items-center ${
              isAuto ? 'border-sky-200/70' : 'border-gray-200'
            }`}
          >
            <div
              aria-live={announceLive ? 'polite' : 'off'}
              className='flex min-h-[3.25rem] flex-1 items-center sm:min-h-[2.75rem]'
            >
              {isAuto ? (
                <div className='flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-sm leading-relaxed text-gray-700'>
                  <span className='font-mono text-xs font-bold uppercase tracking-wider text-sky-700'>
                    0{inspectedIndex + 1} · {inspectedStep.role}
                  </span>
                  <span>{inspectedStep.thought}</span>
                </div>
              ) : (
                <div className='flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-sm leading-relaxed text-gray-600'>
                  <span className='font-mono text-xs font-bold uppercase tracking-wider text-gray-700'>
                    Friction
                  </span>
                  <span>{scenario.manualNote}</span>
                </div>
              )}
            </div>

            {!isAuto ? (
              <button
                type='button'
                onClick={() => handleToggleMode('automated')}
                className='pill-btn pill-btn-primary shrink-0 self-start px-4 py-2 sm:self-auto'
              >
                <FaBolt size={10} aria-hidden />
                Automate Now
                <FaArrowRight size={10} aria-hidden />
              </button>
            ) : (
              <div className='flex shrink-0 flex-wrap items-center gap-3 self-start sm:self-auto'>
                <span className='font-mono text-[11px] font-medium text-gray-500'>
                  Select any node to inspect
                </span>
                {!prefersReducedMotion && (
                  <button
                    type='button'
                    onClick={handleReplay}
                    className='pill-btn pill-btn-neutral px-3.5 py-2'
                  >
                    <FaRotateRight size={10} aria-hidden />
                    Replay
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ThinkingFlow
