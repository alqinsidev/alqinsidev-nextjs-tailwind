'use client'

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
} from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { FaXmark } from 'react-icons/fa6'
import { LINKS } from '@/lib/links'
import {
  MavisAction,
  MavisSprite,
  preloadHomeMavisSprites,
} from '@/components/home/MavisSprite'

const GUIDE_ACTIVE_STORAGE_KEY = 'alqinsidev_mavis_home_guide_active_v1'
const PROMPT_DISMISSED_STORAGE_KEY = 'alqinsidev_mavis_prompt_dismissed_v2'
const PROMPT_APPEAR_DELAY_MS = 7000
const PROMPT_VISIBLE_DURATION_MS = 10000

// Portal choreography (ms). Portal opens -> beat -> MAVIS pops fully out -> portal closes.
const ARRIVAL_TOTAL_MS = 820
const DEPARTURE_TOTAL_MS = 1100

// Portal mouth geometry inside MAVIS's 86x94 actor box (portal: w-[68px] h-5, bottom-1.5).
// Clip keeps everything above the portal's center line, plus the area inside its front lip,
// so MAVIS can only ever be seen *coming out of* the hole (never in front of / below it).
const PORTAL_MOUTH_CLIP =
  "path('M -600 -900 H 686 V 78 H 75 A 32 8 0 0 1 11 78 H -600 Z')"

type PerchId = 'hero' | 'stack' | 'work' | 'contact'
type BubblePlacement =
  'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

interface MeasuredPerch {
  id: PerchId
  x: number
  y: number
}

interface HoveredTarget {
  key: string
  text: string
  action: MavisAction
  x: number
  y: number
  /** `false` = point LEFT (MAVIS sits on component's right side); `true` = point RIGHT (MAVIS sits on component's left side) */
  pointingFlipX: boolean
  bubblePlacement: BubblePlacement
}

const PERCH_ORDER: PerchId[] = ['hero', 'stack', 'work', 'contact']

const FLIP_BUBBLE_X: Record<BubblePlacement, BubblePlacement> = {
  left: 'right',
  right: 'left',
  'top-left': 'top-right',
  'top-right': 'top-left',
  'bottom-left': 'bottom-right',
  'bottom-right': 'bottom-left',
}

function bubbleHorizontalBounds(placement: BubblePlacement, x: number) {
  if (placement === 'right') return [x + 53, x + 291]
  if (placement === 'left') return [x - 291, x - 53]
  if (placement === 'top-right' || placement === 'bottom-right') {
    return [x - 43, x + 195]
  }
  return [x - 195, x + 43]
}

function keepBubbleInStage(
  placement: BubblePlacement,
  x: number,
  stageWidth: number,
): BubblePlacement {
  const [min, max] = bubbleHorizontalBounds(placement, x)
  if (min < 8 || max > stageWidth - 8) return FLIP_BUBBLE_X[placement]
  return placement
}

const PERCH_ACTION: Record<PerchId, MavisAction> = {
  hero: 'wave',
  stack: 'think',
  work: 'point',
  contact: 'wave',
}

function getProjectHoverCopy(summary: string, tag: string): string {
  const sentence = summary.split(/(?<=[.!?])\s/)[0]?.trim() ?? ''
  if (sentence.length > 96) return `${sentence.slice(0, 93).trimEnd()}…`
  if (sentence) return sentence
  return tag
    ? `${tag} — click Details to inspect.`
    : 'Click Details for the deep dive!'
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v))
}

/**
 * Computes MAVIS's horizontal side perch beside any focused component so:
 * 1. MAVIS stands directly beside the left or right edge and points horizontally INTO the component.
 * 2. His explanation bubble opens AWAY from the component (or above MAVIS near viewport edges),
 *    never blocking the focused component itself.
 */
function computeSidePlacement(
  elRect: DOMRect,
  mainRect: DOMRect,
  preferredSide?: string,
  preferredBubble?: string,
): {
  x: number
  y: number
  pointingFlipX: boolean
  bubblePlacement: BubblePlacement
} {
  const elLeft = elRect.left - mainRect.left
  const elRight = elRect.right - mainRect.left
  const elTop = elRect.top - mainRect.top
  const elHeight = elRect.height
  const spaceLeft = elLeft
  const spaceRight = mainRect.width - elRight

  let side: 'left' | 'right'
  if (preferredSide === 'left' && spaceLeft >= 92) {
    side = 'left'
  } else if (preferredSide === 'right' && spaceRight >= 92) {
    side = 'right'
  } else if (elLeft < 240 && spaceLeft >= 92) {
    // Leftmost column card/metric -> sit cleanly in the open left page margin, pointing RIGHT
    side = 'left'
  } else if (spaceRight < 240 && spaceRight >= 92) {
    // Rightmost column card/CTA -> sit cleanly in the open right page margin, pointing LEFT
    side = 'right'
  } else if (spaceRight >= spaceLeft) {
    side = 'right'
  } else {
    side = 'left'
  }

  // Keep MAVIS vertically aligned with buttons, or upper-body/title height on tall cards
  const y = elTop + Math.min(elHeight / 2, 74)

  const validPreferredBubble =
    preferredBubble === 'left' ||
    preferredBubble === 'right' ||
    preferredBubble === 'top-left' ||
    preferredBubble === 'top-right' ||
    preferredBubble === 'bottom-left' ||
    preferredBubble === 'bottom-right'
      ? preferredBubble
      : null

  if (side === 'right') {
    const x = clamp(elRight + 48, 52, mainRect.width - 52)
    const roomRightOfMavis = mainRect.width - (x + 48)
    const placement =
      validPreferredBubble ?? (roomRightOfMavis >= 248 ? 'right' : 'top-left')
    return {
      x,
      y,
      pointingFlipX: false, // MAVIS points LEFT into the component
      bubblePlacement: keepBubbleInStage(placement, x, mainRect.width),
    }
  } else {
    const x = clamp(elLeft - 48, 52, mainRect.width - 52)
    const roomLeftOfMavis = x - 48
    const placement =
      validPreferredBubble ?? (roomLeftOfMavis >= 248 ? 'left' : 'top-right')
    return {
      x,
      y,
      pointingFlipX: true, // MAVIS flips horizontally to point RIGHT into the component
      bubblePlacement: keepBubbleInStage(placement, x, mainRect.width),
    }
  }
}

const SPEED_STREAKS = [
  {
    id: 'streak-sky',
    x1: 92,
    y1: 28,
    x2: 18,
    y2: 102,
    stroke: '#38bdf8',
    width: 4.5,
  },
  {
    id: 'streak-yellow',
    x1: 108,
    y1: 52,
    x2: 40,
    y2: 118,
    stroke: '#facc15',
    width: 4,
  },
  {
    id: 'streak-light',
    x1: 72,
    y1: 18,
    x2: 14,
    y2: 76,
    stroke: '#7dd3fc',
    width: 3,
  },
] as const

export default function MavisHomeGuide() {
  const prefersReducedMotion = useReducedMotion()
  const stageRef = useRef<HTMLDivElement>(null)
  const perchesRef = useRef<MeasuredPerch[]>([])
  const hoveredTargetRef = useRef<HoveredTarget | null>(null)
  const settleTimerRef = useRef<number | null>(null)
  const landTimerRef = useRef<number | null>(null)
  const launchResetTimerRef = useRef<number | null>(null)
  const greetingTimerRef = useRef<number | null>(null)
  const hasGreetedRef = useRef(false)
  const isGuideActiveRef = useRef(false)
  const isDepartingRef = useRef(false)
  const wasFlyingRef = useRef(false)
  const lastPerchRef = useRef<PerchId>('hero')

  // Defaulted to OFF so homepage stays calm until visitor opts in
  const [isGuideActive, setIsGuideActive] = useState(false)
  const [isPromptDismissed, setIsPromptDismissed] = useState(false)
  const [isPromptReady, setIsPromptReady] = useState(false)
  const [isPromptPaused, setIsPromptPaused] = useState(false)
  const [isReady, setIsReady] = useState(false)
  const [activePerch, setActivePerch] = useState<PerchId>('hero')
  const [isFlying, setIsFlying] = useState(false)
  const [isBoosting, setIsBoosting] = useState(false)
  const [isLandingOnContact, setIsLandingOnContact] = useState(false)
  const [flipX, setFlipX] = useState(false)
  const [tiltDeg, setTiltDeg] = useState(0)
  const [bubblePlacement, setBubblePlacement] =
    useState<BubblePlacement>('left')
  const [hoveredTarget, setHoveredTarget] = useState<HoveredTarget | null>(null)
  const [isHoveringMavis, setIsHoveringMavis] = useState(false)
  const [launchState, setLaunchState] = useState<
    'idle' | 'takeoff' | 'returning' | 'departing'
  >('idle')
  const [greetingPhase, setGreetingPhase] = useState<'hello' | 'bye' | null>(
    null,
  )

  const promptRemainingRef = useRef(PROMPT_VISIBLE_DURATION_MS)
  const targetX = useMotionValue(0)
  const targetY = useMotionValue(0)
  const springX = useSpring(targetX, {
    stiffness: 185,
    damping: 25,
    mass: 0.48,
  })
  const springY = useSpring(targetY, {
    stiffness: 185,
    damping: 25,
    mass: 0.48,
  })

  // Restore session toggle preference (defaults to OFF) & schedule prompt appear
  useEffect(() => {
    preloadHomeMavisSprites()
    try {
      if (window.sessionStorage.getItem(GUIDE_ACTIVE_STORAGE_KEY) === '1') {
        setIsGuideActive(true)
      }
      if (window.sessionStorage.getItem(PROMPT_DISMISSED_STORAGE_KEY) === '1') {
        setIsPromptDismissed(true)
      }
    } catch {
      // ignore storage errors
    }

    const promptTimer = window.setTimeout(() => {
      promptRemainingRef.current = PROMPT_VISIBLE_DURATION_MS
      setIsPromptReady(true)
    }, PROMPT_APPEAR_DELAY_MS)

    return () => window.clearTimeout(promptTimer)
  }, [])

  // Auto-hide prompt after visible duration, pausing while hovered/focused
  useEffect(() => {
    if (!isPromptReady || isPromptDismissed || isPromptPaused) return
    const remaining = Math.max(0, promptRemainingRef.current)
    if (remaining === 0) {
      setIsPromptReady(false)
      return
    }
    const startedAt = Date.now()
    const hideTimer = window.setTimeout(() => {
      promptRemainingRef.current = 0
      setIsPromptReady(false)
    }, remaining)
    return () => {
      window.clearTimeout(hideTimer)
      promptRemainingRef.current = Math.max(
        0,
        remaining - (Date.now() - startedAt),
      )
    }
  }, [isPromptReady, isPromptDismissed, isPromptPaused])

  const clearGreetingTimer = useCallback(() => {
    if (greetingTimerRef.current) {
      window.clearTimeout(greetingTimerRef.current)
      greetingTimerRef.current = null
    }
  }, [])

  const showGreeting = useCallback(
    (phase: 'hello' | 'bye', durationMs: number) => {
      clearGreetingTimer()
      setGreetingPhase(phase)
      if (durationMs > 0) {
        greetingTimerRef.current = window.setTimeout(() => {
          greetingTimerRef.current = null
          setGreetingPhase((prev) => (prev === phase ? null : prev))
        }, durationMs)
      }
    },
    [clearGreetingTimer],
  )

  const finalizeGuideOff = useCallback(() => {
    clearGreetingTimer()
    setGreetingPhase(null)
    setIsGuideActive(false)
    hoveredTargetRef.current = null
    setHoveredTarget(null)
    setIsHoveringMavis(false)
    setIsFlying(false)
    setIsBoosting(false)
    setIsLandingOnContact(false)
    setFlipX(false)
    setLaunchState('idle')
    try {
      window.sessionStorage.removeItem(GUIDE_ACTIVE_STORAGE_KEY)
    } catch {
      // ignore
    }
  }, [clearGreetingTimer])

  // Toggle OFF mirrors the arrival: portal opens under MAVIS, he hops, dives in, portal closes.
  const turnGuideOff = useCallback(() => {
    if (launchResetTimerRef.current) {
      window.clearTimeout(launchResetTimerRef.current)
      launchResetTimerRef.current = null
    }
    if (prefersReducedMotion || !isReady || window.innerWidth < 1024) {
      finalizeGuideOff()
      return
    }
    hoveredTargetRef.current = null
    setHoveredTarget(null)
    setIsHoveringMavis(false)
    setIsBoosting(false)
    setIsLandingOnContact(false)
    setTiltDeg(0)
    showGreeting('bye', 0)
    setLaunchState('departing')
    launchResetTimerRef.current = window.setTimeout(() => {
      launchResetTimerRef.current = null
      finalizeGuideOff()
    }, DEPARTURE_TOTAL_MS)
  }, [finalizeGuideOff, isReady, prefersReducedMotion, showGreeting])

  const turnGuideOn = useCallback(() => {
    preloadHomeMavisSprites()
    hasGreetedRef.current = true
    setIsGuideActive(true)
    showGreeting('hello', prefersReducedMotion ? 3200 : ARRIVAL_TOTAL_MS + 3000)
    if (!prefersReducedMotion) {
      if (launchResetTimerRef.current) {
        window.clearTimeout(launchResetTimerRef.current)
      }
      setLaunchState('returning')
      launchResetTimerRef.current = window.setTimeout(() => {
        launchResetTimerRef.current = null
        setLaunchState('idle')
      }, ARRIVAL_TOTAL_MS)
    }
    try {
      window.sessionStorage.setItem(GUIDE_ACTIVE_STORAGE_KEY, '1')
    } catch {
      // ignore
    }
  }, [prefersReducedMotion, showGreeting])

  // Greet on first appear when guide was restored active from session storage
  useEffect(() => {
    if (!isGuideActive || !isReady || launchState !== 'idle') return
    if (hasGreetedRef.current) return
    hasGreetedRef.current = true
    showGreeting('hello', 3200)
  }, [isGuideActive, isReady, launchState, showGreeting])

  const isDeparting = launchState === 'departing'
  const isPortalActive = launchState === 'returning' || isDeparting
  const isGuideShownAsOn = isGuideActive && !isDeparting

  const handleToggleGuide = useCallback(() => {
    if (isDeparting) return
    if (isGuideActive) {
      turnGuideOff()
    } else {
      turnGuideOn()
    }
  }, [isDeparting, isGuideActive, turnGuideOff, turnGuideOn])

  const handleDismissPrompt = useCallback(() => {
    setIsPromptDismissed(true)
    setIsPromptReady(false)
    setIsPromptPaused(false)
    try {
      window.sessionStorage.setItem(PROMPT_DISMISSED_STORAGE_KEY, '1')
    } catch {
      // ignore
    }
  }, [])

  const handlePromptGuideOn = useCallback(() => {
    handleDismissPrompt()
    turnGuideOn()
  }, [handleDismissPrompt, turnGuideOn])

  const handlePromptPause = useCallback(() => setIsPromptPaused(true), [])
  const handlePromptResume = useCallback(() => setIsPromptPaused(false), [])
  const handlePromptBlur = useCallback((e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsPromptPaused(false)
    }
  }, [])

  // Opening the guide counts as engaging with the prompt
  useEffect(() => {
    if (!isGuideActive || isPromptDismissed) return
    handleDismissPrompt()
  }, [isGuideActive, isPromptDismissed, handleDismissPrompt])

  // Keep refs in sync so listeners never tear down active timers on toggle
  useEffect(() => {
    isGuideActiveRef.current = isGuideActive
  }, [isGuideActive])

  useEffect(() => {
    isDepartingRef.current = isDeparting
  }, [isDeparting])

  // Shared-universe takeoff when user confirms opening MAVIS in MavisConfirmModal
  useEffect(() => {
    const onLaunch = () => {
      if (prefersReducedMotion || !isGuideActiveRef.current) return
      if (launchResetTimerRef.current) {
        window.clearTimeout(launchResetTimerRef.current)
      }
      setLaunchState('takeoff')
      launchResetTimerRef.current = window.setTimeout(() => {
        setLaunchState('returning')
        launchResetTimerRef.current = window.setTimeout(() => {
          launchResetTimerRef.current = null
          setLaunchState('idle')
        }, ARRIVAL_TOTAL_MS)
      }, 2100)
    }

    window.addEventListener('mavis:launch', onLaunch)
    return () => {
      window.removeEventListener('mavis:launch', onLaunch)
    }
  }, [prefersReducedMotion])

  // Clean up launch timer only on unmount
  useEffect(() => {
    return () => {
      if (launchResetTimerRef.current) {
        window.clearTimeout(launchResetTimerRef.current)
      }
      if (greetingTimerRef.current) {
        window.clearTimeout(greetingTimerRef.current)
      }
    }
  }, [])

  // Measure real DOM landmarks & fly MAVIS along scroll path or directly beside hovered components
  useEffect(() => {
    if (!isGuideActive) return

    const stageEl = stageRef.current
    const mainEl = stageEl?.parentElement
    if (!stageEl || !mainEl) return

    const updateTargetForScroll = (snapImmediately = false) => {
      const perches = perchesRef.current
      if (perches.length === 0 || isDepartingRef.current) return

      // Reduced motion: park calmly on the Contact card landmark
      if (prefersReducedMotion) {
        const contactPerch =
          perches.find((p) => p.id === 'contact') ?? perches[perches.length - 1]
        targetX.set(contactPerch.x)
        targetY.set(contactPerch.y)
        springX.jump(contactPerch.x)
        springY.jump(contactPerch.y)
        setActivePerch(contactPerch.id)
        setBubblePlacement('left')
        setFlipX(false)
        setIsFlying(false)
        setIsReady(true)
        return
      }

      // If visitor is hovering any CTA / explainable item / project card, fly to its horizontal side
      const activeHover = hoveredTargetRef.current
      if (activeHover && window.innerWidth >= 1024) {
        targetX.set(activeHover.x)
        targetY.set(activeHover.y)
        setBubblePlacement(activeHover.bubblePlacement)
        setIsReady(true)
        return
      }

      const mainRect = mainEl.getBoundingClientRect()
      const mainTopInDoc = mainRect.top + window.scrollY
      const scrollY = window.scrollY
      const viewportH = window.innerHeight
      const docHeight = document.documentElement.scrollHeight

      let nextX = perches[0].x
      let nextY = perches[0].y
      let nextPerchId: PerchId = perches[0].id

      if (scrollY <= 36) {
        nextX = perches[0].x
        nextY = perches[0].y
        nextPerchId = perches[0].id
      } else if (scrollY + viewportH >= docHeight - 64) {
        const last = perches[perches.length - 1]
        nextX = last.x
        nextY = last.y
        nextPerchId = last.id
      } else {
        const focusY = scrollY + viewportH * 0.4 - mainTopInDoc

        if (focusY <= perches[0].y) {
          nextX = perches[0].x
          nextY = perches[0].y
          nextPerchId = perches[0].id
        } else if (focusY >= perches[perches.length - 1].y) {
          const last = perches[perches.length - 1]
          nextX = last.x
          nextY = last.y
          nextPerchId = last.id
        } else {
          for (let i = 0; i < perches.length - 1; i++) {
            const a = perches[i]
            const b = perches[i + 1]
            if (focusY >= a.y && focusY <= b.y) {
              const span = Math.max(1, b.y - a.y)
              const rawT = clamp((focusY - a.y) / span, 0, 1)

              const DEAD = 0.14
              if (rawT <= DEAD) {
                nextX = a.x
                nextY = a.y
                nextPerchId = a.id
              } else if (rawT >= 1 - DEAD) {
                nextX = b.x
                nextY = b.y
                nextPerchId = b.id
              } else {
                const p = (rawT - DEAD) / (1 - DEAD * 2)
                const u = p * p * (3 - 2 * p)
                const midX = (a.x + b.x) / 2
                const midY = (a.y + b.y) / 2
                const arcOffset = i % 2 === 0 ? 54 : -44
                const ctrlX = clamp(midX + arcOffset, 96, mainRect.width - 56)
                const ctrlY = midY
                const inv = 1 - u
                nextX = inv * inv * a.x + 2 * inv * u * ctrlX + u * u * b.x
                nextY = inv * inv * a.y + 2 * inv * u * ctrlY + u * u * b.y
                nextPerchId = u < 0.5 ? a.id : b.id
              }
              break
            }
          }
        }
      }

      targetX.set(nextX)
      targetY.set(nextY)
      setBubblePlacement(nextX < 360 ? 'right' : 'left')
      if (snapImmediately) {
        springX.jump(nextX)
        springY.jump(nextY)
      }

      if (lastPerchRef.current !== nextPerchId) {
        lastPerchRef.current = nextPerchId
        setActivePerch(nextPerchId)
      }
      setIsReady(true)
    }

    const measureAnchors = (snapImmediately = false) => {
      if (window.innerWidth < 1024) return
      const mainRect = mainEl.getBoundingClientRect()
      const found: MeasuredPerch[] = []

      for (const id of PERCH_ORDER) {
        const el = mainEl.querySelector(
          `[data-mavis-anchor="${id}"]`,
        ) as HTMLElement | null
        if (!el) continue
        const r = el.getBoundingClientRect()
        const x = clamp(
          r.left - mainRect.left + r.width / 2,
          96,
          mainRect.width - 56,
        )
        const y = r.top - mainRect.top + r.height / 2
        found.push({ id, x, y })
      }

      if (found.length > 0) {
        perchesRef.current = found
        updateTargetForScroll(snapImmediately)
      }
    }

    const onMouseOver = (e: MouseEvent) => {
      if (
        isDepartingRef.current ||
        prefersReducedMotion ||
        window.innerWidth < 1024
      ) {
        return
      }
      const target = e.target as HTMLElement | null
      if (!target) return

      const mainRect = mainEl.getBoundingClientRect()

      // 1. Project cards in Recent Work
      const card = target.closest('[data-mavis-project]') as HTMLElement | null
      if (card) {
        const name = card.dataset.mavisProject || ''
        const summary = card.dataset.mavisProjectSummary || ''
        const tag = card.dataset.mavisProjectTag || ''
        const key = `project:${name}`
        if (name && hoveredTargetRef.current?.key !== key) {
          const placement = computeSidePlacement(
            card.getBoundingClientRect(),
            mainRect,
            card.dataset.mavisSide,
            card.dataset.mavisBubble,
          )
          const nextTarget: HoveredTarget = {
            key,
            text: getProjectHoverCopy(summary, tag),
            action: 'point',
            ...placement,
          }
          hoveredTargetRef.current = nextTarget
          setHoveredTarget(nextTarget)
          setFlipX(nextTarget.pointingFlipX)
          updateTargetForScroll(false)
        }
        return
      }

      // 2. Any CTA or explainable item
      const explainEl = target.closest(
        '[data-mavis-explain]',
      ) as HTMLElement | null
      if (explainEl) {
        const text = explainEl.dataset.mavisExplain || ''
        const key = `explain:${text}`
        if (text && hoveredTargetRef.current?.key !== key) {
          const placement = computeSidePlacement(
            explainEl.getBoundingClientRect(),
            mainRect,
            explainEl.dataset.mavisSide,
            explainEl.dataset.mavisBubble,
          )
          const requestedAction = explainEl.dataset.mavisAction
          const nextTarget: HoveredTarget = {
            key,
            text,
            // Point into the focused component; allow per-item reaction override
            action:
              requestedAction === 'thumbsup' || requestedAction === 'think'
                ? requestedAction
                : 'point',
            ...placement,
          }
          hoveredTargetRef.current = nextTarget
          setHoveredTarget(nextTarget)
          setFlipX(nextTarget.pointingFlipX)
          updateTargetForScroll(false)
        }
      }
    }

    const onMouseOut = (e: MouseEvent) => {
      if (isDepartingRef.current) return
      const target = e.target as HTMLElement | null
      if (!target) return
      const related = e.relatedTarget as Node | null

      const focusedEl = target.closest(
        '[data-mavis-project], [data-mavis-explain]',
      ) as HTMLElement | null
      if (!focusedEl) return
      if (related && focusedEl.contains(related)) return

      hoveredTargetRef.current = null
      setHoveredTarget(null)
      setFlipX(false)
      updateTargetForScroll(false)
    }

    measureAnchors(true)

    const fontsReady = document.fonts?.ready
    if (fontsReady) {
      fontsReady.then(() => measureAnchors(false)).catch(() => {})
    }

    const resizeObserver = new ResizeObserver(() => measureAnchors(false))
    resizeObserver.observe(mainEl)

    let rafId = 0
    const onScroll = () => {
      if (isDepartingRef.current) return
      if (hoveredTargetRef.current) {
        hoveredTargetRef.current = null
        setHoveredTarget(null)
        setFlipX(false)
      }
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        updateTargetForScroll(false)
      })
    }

    const onResize = () => measureAnchors(false)

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseout', onMouseOut)

    return () => {
      resizeObserver.disconnect()
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
    }
  }, [isGuideActive, prefersReducedMotion, springX, springY, targetX, targetY])

  // Drive velocity-reactive flight pose, dive/climb pitch, boost & target orientation on settle
  useEffect(() => {
    if (prefersReducedMotion || !isGuideActive) return

    const evaluateFlight = () => {
      const vx = springX.getVelocity()
      const vy = springY.getVelocity()
      const dx = targetX.get() - springX.get()
      const dy = targetY.get() - springY.get()
      const speed = Math.hypot(vx, vy)
      const dist = Math.hypot(dx, dy)

      if (speed > 75 || dist > 16) {
        if (settleTimerRef.current) {
          window.clearTimeout(settleTimerRef.current)
          settleTimerRef.current = null
        }
        if (!wasFlyingRef.current) {
          wasFlyingRef.current = true
          setIsFlying(true)
          setIsLandingOnContact(false)
        }
        setIsBoosting(speed > 420)

        const movingLeft = vx < -45
        if (movingLeft) setFlipX(true)
        else if (vx > 45) setFlipX(false)

        let pitch = 0
        if (vy > 70) {
          pitch = 17
        } else if (vy < -70) {
          pitch = -11
        } else if (Math.abs(vx) > 65) {
          pitch = 11
        }
        const signedPitch = clamp(
          (pitch + clamp(Math.abs(vx) * 0.008, 0, 5)) * (movingLeft ? -1 : 1),
          -22,
          22,
        )
        setTiltDeg(Math.round(signedPitch))
      } else if (wasFlyingRef.current && !settleTimerRef.current) {
        settleTimerRef.current = window.setTimeout(() => {
          settleTimerRef.current = null
          wasFlyingRef.current = false
          setIsFlying(false)
          setIsBoosting(false)
          setTiltDeg(0)

          // If settled beside a hovered component, lock facing direction to point INTO it!
          if (hoveredTargetRef.current) {
            setFlipX(hoveredTargetRef.current.pointingFlipX)
          } else {
            setFlipX(false)
            if (lastPerchRef.current === 'contact') {
              setIsLandingOnContact(true)
              if (landTimerRef.current) {
                window.clearTimeout(landTimerRef.current)
              }
              landTimerRef.current = window.setTimeout(() => {
                setIsLandingOnContact(false)
              }, 520)
            }
          }
        }, 85)
      }
    }

    const unsubX = springX.on('change', evaluateFlight)
    const unsubY = springY.on('change', evaluateFlight)
    return () => {
      unsubX()
      unsubY()
      if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current)
      if (landTimerRef.current) window.clearTimeout(landTimerRef.current)
    }
  }, [isGuideActive, prefersReducedMotion, springX, springY, targetX, targetY])

  const isReactingToHover = Boolean(hoveredTarget) && !isFlying
  const currentAction: MavisAction =
    launchState === 'takeoff'
      ? 'fly'
      : launchState === 'returning' || isLandingOnContact
        ? 'land'
        : isDeparting
          ? 'wave'
          : isFlying
            ? 'fly'
            : isReactingToHover && hoveredTarget
              ? hoveredTarget.action
              : PERCH_ACTION[activePerch]

  const activeBubbleText =
    isReactingToHover && hoveredTarget
      ? hoveredTarget.text
      : greetingPhase === 'bye'
        ? 'Bye!'
        : greetingPhase === 'hello'
          ? "Hi, I'm Mavis! Hover anything for a quick tour."
          : isHoveringMavis
            ? 'Click me to chat on MAVIS AI →'
            : null

  const activeBubbleKey =
    isReactingToHover && hoveredTarget
      ? hoveredTarget.key
      : greetingPhase
        ? `greeting:${greetingPhase}`
        : 'self-hover'

  const isGreetingVisible =
    !isReactingToHover &&
    (greetingPhase === 'bye'
      ? isDeparting
      : greetingPhase === 'hello' &&
        !isFlying &&
        !isLandingOnContact &&
        (launchState === 'returning' || launchState === 'idle'))

  const showFlyingBubble =
    isGuideActive &&
    isReady &&
    Boolean(activeBubbleText) &&
    (isGreetingVisible ||
      (!isFlying &&
        !isLandingOnContact &&
        launchState === 'idle' &&
        greetingPhase === null))

  const bubblePositionClass =
    bubblePlacement === 'right'
      ? 'left-[calc(100%+10px)] top-1'
      : bubblePlacement === 'left'
        ? 'right-[calc(100%+10px)] top-1'
        : bubblePlacement === 'top-right'
          ? 'bottom-[calc(100%+8px)] left-0'
          : bubblePlacement === 'top-left'
            ? 'bottom-[calc(100%+8px)] right-0'
            : bubblePlacement === 'bottom-right'
              ? 'top-[calc(100%+6px)] left-0'
              : 'top-[calc(100%+6px)] right-0'

  const bubblePointerClass =
    bubblePlacement === 'right'
      ? '-left-[6px] top-3.5 border-b border-l'
      : bubblePlacement === 'left'
        ? '-right-[6px] top-3.5 border-r border-t'
        : bubblePlacement === 'top-right'
          ? '-bottom-[6px] left-7 border-b border-r'
          : bubblePlacement === 'top-left'
            ? '-bottom-[6px] right-7 border-b border-r'
            : bubblePlacement === 'bottom-right'
              ? '-top-[6px] left-7 border-l border-t'
              : '-top-[6px] right-7 border-l border-t'

  const bubbleOffsetInitial =
    bubblePlacement === 'right'
      ? { x: -8, y: 2 }
      : bubblePlacement === 'left'
        ? { x: 8, y: 2 }
        : bubblePlacement === 'bottom-right' ||
            bubblePlacement === 'bottom-left'
          ? { x: 0, y: -8 }
          : { x: 0, y: 8 }

  return (
    <>
      {/* Desktop (lg+) Section-Docking Storybook Guide — only active when toggled ON */}
      <div
        ref={stageRef}
        aria-hidden={!isGuideActive}
        className='pointer-events-none absolute inset-0 z-30 hidden overflow-x-clip lg:block'
      >
        <AnimatePresence>
          {isGuideActive && isReady && (
            <motion.div
              key='mavis-active-guide'
              style={{
                x: springX,
                y: springY,
              }}
              // No container fade: the portal itself is the entrance/exit
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{
                opacity: 0,
                transition: { duration: prefersReducedMotion ? 0.2 : 0 },
              }}
              className='pointer-events-auto absolute left-0 top-0 -ml-[44px] -mt-[46px]'
            >
              <div
                onMouseEnter={() => setIsHoveringMavis(true)}
                onMouseLeave={() => setIsHoveringMavis(false)}
                className='group relative flex items-center'
              >
                {/* Hover-only smooth explanation bubble (always oriented away from focused component) */}
                <AnimatePresence mode='wait'>
                  {showFlyingBubble && activeBubbleText && (
                    <motion.div
                      key={activeBubbleKey}
                      initial={{
                        opacity: 0,
                        scale: 0.95,
                        ...bubbleOffsetInitial,
                      }}
                      animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                      exit={{
                        opacity: 0,
                        scale: 0.96,
                        x: bubbleOffsetInitial.x * 0.6,
                        y: bubbleOffsetInitial.y * 0.6,
                        transition: { duration: 0.26, ease: 'easeInOut' },
                      }}
                      transition={{
                        duration: 0.32,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`pointer-events-none absolute w-max max-w-[238px] ${bubblePositionClass}`}
                    >
                      <div className='relative rounded-2xl border border-b-[3px] border-sky-200 border-b-sky-300 bg-white px-3.5 py-1.5 text-left shadow-sm'>
                        <span
                          aria-hidden
                          className={`absolute h-2.5 w-2.5 rotate-45 border-sky-200 bg-white ${bubblePointerClass}`}
                        />
                        <span className='block text-[12px] font-semibold leading-snug text-gray-700'>
                          {activeBubbleText}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Sonic-boom launch ring during shared-universe takeoff */}
                <AnimatePresence>
                  {launchState === 'takeoff' && (
                    <motion.div
                      key='mavis-launch-ring'
                      aria-hidden
                      initial={{ scale: 0.3, opacity: 0 }}
                      animate={{
                        scale: [0.3, 1.2, 1.7],
                        opacity: [0, 0.9, 0],
                      }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: 0.38,
                        delay: 0.14,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className='pointer-events-none absolute inset-x-0 bottom-1.5 mx-auto h-5 w-[68px] rounded-[100%] border-2 border-sky-400 shadow-[0_0_0_2px_rgba(250,204,21,0.45)]'
                    />
                  )}
                </AnimatePresence>

                {/* Subtle sky/yellow speed streaks during fast scroll or modal launch */}
                <AnimatePresence>
                  {(isBoosting || launchState === 'takeoff') && (
                    <motion.svg
                      key='mavis-flight-streaks'
                      aria-hidden
                      viewBox='0 0 120 120'
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{
                        opacity: [0, 0.95, 0],
                        scale: [0.85, 1.1, 1.25],
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.34, ease: 'easeOut' }}
                      className='pointer-events-none absolute -bottom-3 -left-4 h-24 w-24'
                    >
                      {SPEED_STREAKS.map((line) => (
                        <line
                          key={line.id}
                          x1={line.x1}
                          y1={line.y1}
                          x2={line.x2}
                          y2={line.y2}
                          stroke={line.stroke}
                          strokeWidth={line.width}
                          strokeLinecap='round'
                        />
                      ))}
                    </motion.svg>
                  )}
                </AnimatePresence>

                {/*
                  Portal hole (arrival + departure):
                  Arrival   0-110ms snap open, empty beat, MAVIS out by ~560ms, closes 590-800ms.
                  Departure 0-120ms open under him, he dives in by ~520ms, closes 530-680ms.
                */}
                <AnimatePresence>
                  {isPortalActive && (
                    <motion.div
                      key={`mavis-portal-${launchState}`}
                      aria-hidden
                      initial={{ scaleX: 0, scaleY: 0, opacity: 0 }}
                      animate={{
                        scaleX: [0, 1.14, 1, 1, 0],
                        scaleY: [0, 1.06, 1, 1, 0],
                        opacity: [0, 1, 1, 1, 0],
                      }}
                      exit={{ scaleX: 0, scaleY: 0, opacity: 0 }}
                      transition={
                        isDeparting
                          ? {
                              duration: 1.1,
                              times: [0, 0.1, 0.18, 0.86, 1],
                              ease: [0.16, 1, 0.3, 1],
                            }
                          : {
                              duration: 0.8,
                              times: [0, 0.14, 0.24, 0.74, 1],
                              ease: [0.16, 1, 0.3, 1],
                            }
                      }
                      className='pointer-events-none absolute inset-x-0 bottom-1.5 mx-auto h-5 w-[68px] rounded-[100%] border-2 border-sky-400 bg-gradient-to-b from-sky-900 via-sky-700 to-sky-500 shadow-[0_0_0_3px_rgba(186,230,253,0.7)]'
                    />
                  )}
                </AnimatePresence>

                {/* Portal-mouth clip: MAVIS is only visible above the hole's opening while portal is active */}
                <div
                  style={
                    isPortalActive
                      ? {
                          clipPath: PORTAL_MOUTH_CLIP,
                          WebkitClipPath: PORTAL_MOUTH_CLIP,
                        }
                      : undefined
                  }
                >
                  {/* MAVIS interactive mascot actor */}
                  <motion.a
                    href={LINKS.mavis}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label='Ask MAVIS AI about Padlan'
                    title='Ask MAVIS AI'
                    style={{ transformOrigin: '50% 80%' }}
                    animate={
                      launchState === 'takeoff'
                        ? {
                            x: [0, -10, 180, 440],
                            y: [0, 12, -190, -520],
                            scaleX: [1, 1.15, 0.86, 0.45],
                            scaleY: [1, 0.84, 1.18, 0.6],
                            rotate: [0, -9, 18, 25],
                            opacity: [1, 1, 1, 0],
                          }
                        : launchState === 'returning'
                          ? {
                              // Stretched rise -> apex hang -> landing squash -> settle (fully opaque; clip does the reveal)
                              x: 0,
                              y: [90, -14, -10, 3, 0],
                              scaleX: [0.78, 0.9, 1, 1.07, 1],
                              scaleY: [1.16, 1.1, 1, 0.93, 1],
                              rotate: 0,
                              opacity: 1,
                            }
                          : isDeparting
                            ? {
                                // Anticipation hop -> stretched dive straight into the hole
                                x: 0,
                                y: [0, -12, -12, 96],
                                scaleX: [1, 1.06, 0.94, 0.78],
                                scaleY: [1, 0.94, 1.06, 1.16],
                                rotate: 0,
                                opacity: 1,
                              }
                            : isLandingOnContact
                              ? {
                                  x: 0,
                                  y: [-10, 4, 0],
                                  scaleX: [0.92, 1.08, 1],
                                  scaleY: [1.08, 0.92, 1],
                                  rotate: 0,
                                  opacity: 1,
                                }
                              : {
                                  x: 0,
                                  y: 0,
                                  scaleX: isFlying ? 0.95 : 1,
                                  scaleY: isFlying ? 1.06 : 1,
                                  rotate: isFlying ? tiltDeg : 0,
                                  opacity: 1,
                                }
                    }
                    transition={
                      launchState === 'takeoff'
                        ? {
                            duration: 0.62,
                            times: [0, 0.24, 0.58, 1],
                            ease: [0.22, 0, 0.85, 0.15],
                          }
                        : launchState === 'returning'
                          ? {
                              duration: 0.46,
                              delay: 0.1,
                              times: [0, 0.38, 0.55, 0.8, 1],
                              ease: [0.16, 1, 0.3, 1],
                            }
                          : isDeparting
                            ? {
                                duration: 0.8,
                                delay: 0.18,
                                times: [0, 0.28, 0.42, 1],
                                ease: [0.5, 0, 0.75, 0],
                              }
                            : isLandingOnContact
                              ? { duration: 0.44, ease: [0.16, 1, 0.3, 1] }
                              : { duration: 0.14, ease: 'easeOut' }
                    }
                    className='block cursor-pointer rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500'
                  >
                    <MavisSprite
                      action={currentAction}
                      size={86}
                      showShadow={true}
                      shadowVisible={!isFlying && launchState === 'idle'}
                      float={
                        !isFlying &&
                        !isLandingOnContact &&
                        launchState === 'idle'
                      }
                      loop={launchState === 'idle' && !isLandingOnContact}
                      flipX={flipX}
                    />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom-Right Circular Toggle Button + Delayed Smooth Chat Bubble Prompt */}
      <div className='fixed bottom-5 right-5 z-40 flex items-center gap-3'>
        <span role='status' className='sr-only lg:hidden'>
          {!isGuideActive && isPromptReady && !isPromptDismissed
            ? "Hi, I'm Mavis — ask me anything."
            : ''}
        </span>
        <span role='status' className='sr-only hidden lg:inline'>
          {!isGuideActive && isPromptReady && !isPromptDismissed
            ? "Hi, I'm Mavis — want a quick tour?"
            : ''}
        </span>

        {/* Shared prompt bubble: pauses hide timer while hovered or focused */}
        <AnimatePresence>
          {!isGuideActive && isPromptReady && !isPromptDismissed && (
            <motion.div
              key='mavis-toggle-bubble'
              initial={{ opacity: 0, x: 14, y: 4, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{
                opacity: 0,
                x: 10,
                y: 3,
                scale: 0.96,
                transition: { duration: 0.36, ease: [0.4, 0, 0.2, 1] },
              }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className='relative max-w-[calc(100vw-6.5rem)] lg:max-w-[280px]'
            >
              <div
                onMouseEnter={handlePromptPause}
                onMouseLeave={handlePromptResume}
                onFocusCapture={handlePromptPause}
                onBlurCapture={handlePromptBlur}
                className='relative flex items-center rounded-2xl border border-b-[3px] border-sky-200 border-b-sky-300 bg-white py-2.5 pl-3.5 pr-11 shadow-sm'
              >
                <span
                  aria-hidden
                  className='absolute -right-[6px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-r border-t border-sky-200 bg-white'
                />
                <button
                  type='button'
                  onClick={handlePromptGuideOn}
                  className='hidden text-left text-xs font-semibold leading-snug text-gray-700 transition-colors hover:text-sky-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 lg:block'
                >
                  Hi, I&apos;m Mavis — want a quick tour?
                </button>
                <a
                  href={LINKS.mavis}
                  target='_blank'
                  rel='noopener noreferrer'
                  onClick={handleDismissPrompt}
                  className='text-left text-xs font-semibold leading-snug text-gray-700 transition-colors hover:text-sky-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 lg:hidden'
                >
                  Hi, I&apos;m Mavis — ask me anything.
                </a>
                <button
                  type='button'
                  onClick={handleDismissPrompt}
                  aria-label='Dismiss MAVIS message'
                  className='absolute right-1.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-gray-400 transition-colors after:absolute after:-inset-1.5 after:content-[""] hover:bg-sky-50 hover:text-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500'
                >
                  <FaXmark size={10} aria-hidden />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Desktop (lg+): Circular Toggle Button */}
        <button
          type='button'
          onClick={handleToggleGuide}
          aria-pressed={isGuideShownAsOn}
          aria-label={
            isGuideShownAsOn
              ? 'Turn off MAVIS page guide'
              : 'Turn on MAVIS page guide'
          }
          title={
            isGuideShownAsOn ? 'Turn off MAVIS guide' : 'Turn on MAVIS guide'
          }
          className={`relative hidden h-14 w-14 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-b-4 shadow-md transition-transform duration-100 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 active:translate-y-0.5 lg:inline-flex ${
            isGuideShownAsOn
              ? 'border-sky-600 border-b-sky-700 bg-sky-500 text-white hover:bg-sky-400'
              : 'border-sky-200 border-b-sky-300 bg-white hover:border-sky-300 hover:bg-sky-50/40'
          }`}
        >
          {isGuideShownAsOn ? (
            <FaXmark size={20} aria-hidden className='pointer-events-none' />
          ) : (
            <>
              <span className='pointer-events-none flex items-center justify-center'>
                <MavisSprite
                  action='wave'
                  size={44}
                  showShadow={false}
                  float={false}
                />
              </span>
              {!isPromptDismissed && (
                <span
                  aria-hidden
                  className='pointer-events-none absolute right-0.5 top-0.5 h-3 w-3 rounded-full border-2 border-white bg-yellow-400'
                />
              )}
            </>
          )}
        </button>

        {/* Mobile & Tablet (< lg): Circular MAVIS button */}
        <a
          href={LINKS.mavis}
          target='_blank'
          rel='noopener noreferrer'
          aria-label='Ask MAVIS AI about Padlan'
          className='relative inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-b-4 border-sky-200 border-b-sky-300 bg-white shadow-md transition-transform duration-100 hover:-translate-y-0.5 hover:border-sky-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 active:translate-y-0.5 lg:hidden'
        >
          <span className='pointer-events-none flex items-center justify-center'>
            <MavisSprite
              action='wave'
              size={44}
              showShadow={false}
              float={false}
            />
          </span>
          {!isPromptDismissed && (
            <span
              aria-hidden
              className='pointer-events-none absolute right-0.5 top-0.5 h-3 w-3 rounded-full border-2 border-white bg-yellow-400'
            />
          )}
        </a>
      </div>
    </>
  )
}
