'use client'

import { useReducedMotion } from 'framer-motion'

/**
 * Helper to draw an extruded isometric rounded-square prism with
 * mathematically exact de Casteljau tangents at the leftmost/rightmost corners.
 * Uses 30-degree isometric projection:
 *   u = (+0.866, +0.5)   (down-right)
 *   v = (-0.866, +0.5)   (down-left)
 */
function IsoBlock({
  cx,
  cy,
  size = 100,
  radius = 16,
  depth = 24,
  topFill,
  leftFill,
  rightFill,
  stroke = '#1E293B',
  strokeWidth = 2,
  showShadow = true,
  shadowOffset = 14,
}: {
  cx: number
  cy: number
  size?: number
  radius?: number
  depth?: number
  topFill: string
  leftFill: string
  rightFill: string
  stroke?: string
  strokeWidth?: number
  showShadow?: boolean
  shadowOffset?: number
}) {
  const ux = 0.8660254
  const uy = 0.5
  const vx = -0.8660254
  const vy = 0.5

  const h = size / 2
  const r = Math.min(radius, h * 0.45)

  const p = (a: number, b: number, z = 0): [number, number] => [
    cx + a * ux + b * vx,
    cy + a * uy + b * vy + z,
  ]

  const fmt = (pt: [number, number]) => `${pt[0].toFixed(2)} ${pt[1].toFixed(2)}`

  // Top face (rounded diamond)
  const topFacePath = [
    `M ${fmt(p(-h + r, -h))}`,
    `L ${fmt(p(h - r, -h))}`,
    `Q ${fmt(p(h, -h))} ${fmt(p(h, -h + r))}`,
    `L ${fmt(p(h, h - r))}`,
    `Q ${fmt(p(h, h))} ${fmt(p(h - r, h))}`,
    `L ${fmt(p(-h + r, h))}`,
    `Q ${fmt(p(-h, h))} ${fmt(p(-h, h - r))}`,
    `L ${fmt(p(-h, -h + r))}`,
    `Q ${fmt(p(-h, -h))} ${fmt(p(-h + r, -h))}`,
    'Z',
  ].join(' ')

  // Exact horizontal tangent points via de Casteljau subdivision at t = 0.5:
  // Leftmost corner Q (-h, h-r) -> (-h, h) -> (-h+r, h):
  //   midpoint M_L = (-h + 0.25r, h - 0.25r)
  //   second half control C_L2 = (-h + 0.5r, h)
  // Rightmost corner Q (h-r, -h) -> (h, -h) -> (h, -h+r):
  //   midpoint M_R = (h - 0.25r, -h + 0.25r)
  //   second half control C_R2 = (h, -h + 0.5r)
  // Bottom corner Q (h, h-r) -> (h, h) -> (h-r, h):
  //   midpoint M_B = (h - 0.25r, h - 0.25r)
  //   first half control C_B1 = (h, h - 0.5r)
  //   second half control C_B2 = (h - 0.5r, h)
  const cleanSkirt = [
    `M ${fmt(p(-h + 0.25 * r, h - 0.25 * r, 0))}`,
    `L ${fmt(p(-h + 0.25 * r, h - 0.25 * r, depth))}`,
    `Q ${fmt(p(-h + 0.5 * r, h, depth))} ${fmt(p(-h + r, h, depth))}`,
    `L ${fmt(p(h - r, h, depth))}`,
    `Q ${fmt(p(h, h, depth))} ${fmt(p(h, h - r, depth))}`,
    `L ${fmt(p(h, -h + r, depth))}`,
    `Q ${fmt(p(h, -h + 0.5 * r, depth))} ${fmt(p(h - 0.25 * r, -h + 0.25 * r, depth))}`,
    `L ${fmt(p(h - 0.25 * r, -h + 0.25 * r, 0))}`,
    `Q ${fmt(p(h, -h + 0.5 * r, 0))} ${fmt(p(h, -h + r, 0))}`,
    `L ${fmt(p(h, h - r, 0))}`,
    `Q ${fmt(p(h, h, 0))} ${fmt(p(h - r, h, 0))}`,
    `L ${fmt(p(-h + r, h, 0))}`,
    `Q ${fmt(p(-h + 0.5 * r, h, 0))} ${fmt(p(-h + 0.25 * r, h - 0.25 * r, 0))}`,
    'Z',
  ].join(' ')

  // Front-right darker side shade (from bottom midpoint M_B to right tangent M_R)
  const rightSideShade = [
    `M ${fmt(p(h - 0.25 * r, h - 0.25 * r, 0))}`,
    `Q ${fmt(p(h, h - 0.5 * r, 0))} ${fmt(p(h, h - r, 0))}`,
    `L ${fmt(p(h, -h + r, 0))}`,
    `Q ${fmt(p(h, -h + 0.5 * r, 0))} ${fmt(p(h - 0.25 * r, -h + 0.25 * r, 0))}`,
    `L ${fmt(p(h - 0.25 * r, -h + 0.25 * r, depth))}`,
    `Q ${fmt(p(h, -h + 0.5 * r, depth))} ${fmt(p(h, -h + r, depth))}`,
    `L ${fmt(p(h, h - r, depth))}`,
    `Q ${fmt(p(h, h - 0.5 * r, depth))} ${fmt(p(h - 0.25 * r, h - 0.25 * r, depth))}`,
    'Z',
  ].join(' ')

  const bottomCreaseTop = p(h - 0.25 * r, h - 0.25 * r, 0)
  const bottomCreaseBot = p(h - 0.25 * r, h - 0.25 * r, depth)

  const shadowPath = [
    `M ${fmt(p(-h + r, -h, depth + shadowOffset))}`,
    `L ${fmt(p(h - r, -h, depth + shadowOffset))}`,
    `Q ${fmt(p(h, -h, depth + shadowOffset))} ${fmt(p(h, -h + r, depth + shadowOffset))}`,
    `L ${fmt(p(h, h - r, depth + shadowOffset))}`,
    `Q ${fmt(p(h, h, depth + shadowOffset))} ${fmt(p(h - r, h, depth + shadowOffset))}`,
    `L ${fmt(p(-h + r, h, depth + shadowOffset))}`,
    `Q ${fmt(p(-h, h, depth + shadowOffset))} ${fmt(p(-h, h - r, depth + shadowOffset))}`,
    `L ${fmt(p(-h, -h + r, depth + shadowOffset))}`,
    `Q ${fmt(p(-h, -h, depth + shadowOffset))} ${fmt(p(-h + r, -h, depth + shadowOffset))}`,
    'Z',
  ].join(' ')

  return (
    <g>
      {showShadow && (
        <path
          d={shadowPath}
          fill='#94A3B8'
          fillOpacity='0.22'
          filter='url(#iso-soft-shadow)'
        />
      )}
      <path d={cleanSkirt} fill={leftFill} />
      <path d={rightSideShade} fill={rightFill} />
      <path
        d={cleanSkirt}
        fill='none'
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin='round'
      />
      <line
        x1={bottomCreaseTop[0]}
        y1={bottomCreaseTop[1]}
        x2={bottomCreaseBot[0]}
        y2={bottomCreaseBot[1]}
        stroke={stroke}
        strokeWidth={1.1}
        strokeOpacity={0.2}
      />
      <path
        d={topFacePath}
        fill={topFill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin='round'
      />
    </g>
  )
}

const NEURAL_NODES: Array<{
  id: number
  x: number
  y: number
  accent?: boolean
  delay: number
}> = [
  { id: 0, x: -30, y: -14, delay: 0.0 },
  { id: 1, x: -12, y: -28, accent: true, delay: 0.25 },
  { id: 2, x: 10, y: -24, delay: 0.5 },
  { id: 3, x: 28, y: -10, accent: true, delay: 0.75 },
  { id: 4, x: -28, y: 10, accent: true, delay: 0.4 },
  { id: 5, x: -8, y: -4, accent: true, delay: 0.65 },
  { id: 6, x: 12, y: 0, delay: 0.9 },
  { id: 7, x: 30, y: 12, delay: 1.15 },
  { id: 8, x: -16, y: 24, delay: 0.8 },
  { id: 9, x: 4, y: 22, accent: true, delay: 1.05 },
  { id: 10, x: 22, y: 26, accent: true, delay: 1.3 },
]

const NEURAL_EDGES: Array<[number, number]> = [
  [0, 1],
  [0, 4],
  [0, 5],
  [1, 2],
  [1, 5],
  [2, 3],
  [2, 5],
  [2, 6],
  [3, 6],
  [3, 7],
  [4, 5],
  [4, 8],
  [5, 6],
  [5, 8],
  [5, 9],
  [6, 7],
  [6, 9],
  [6, 10],
  [7, 10],
  [8, 9],
  [9, 10],
]

// Pipe 1: AI Block top-right edge -> Server top-right edge
const PIPE_1_PATH =
  'M 218 117 L 258 94 Q 272 86 286 94 L 388 153 Q 402 161 388 169 L 364 183'

// Pipe 2: Server bottom-tier front-left port -> App card front-left wall
const PIPE_2_PATH =
  'M 278 273 L 244 293 Q 230 301 244 309 L 352 371 Q 366 379 380 371 L 423 346'

export default function PortfolioHeroVisual() {
  const prefersReducedMotion = useReducedMotion()
  const animate = !prefersReducedMotion

  return (
    <div className='relative flex w-full max-w-[480px] items-center justify-center'>
      <svg
        viewBox='0 0 640 450'
        className='h-auto w-full select-none overflow-visible'
        role='img'
        aria-label='Animated isometric architecture connecting an AI neural module, a stacked backend server, and a web application interface'
      >
        <defs>
          <filter
            id='iso-soft-shadow'
            x='-20%'
            y='-20%'
            width='140%'
            height='140%'
          >
            <feGaussianBlur stdDeviation='5' />
          </filter>

          <filter
            id='packet-glow'
            x='-80%'
            y='-80%'
            width='260%'
            height='260%'
          >
            <feGaussianBlur stdDeviation='2.8' result='blur' />
            <feMerge>
              <feMergeNode in='blur' />
              <feMergeNode in='SourceGraphic' />
            </feMerge>
          </filter>

          <linearGradient id='ai-top-grad' x1='0%' y1='0%' x2='100%' y2='100%'>
            <stop offset='0%' stopColor='#48C6FB' />
            <stop offset='100%' stopColor='#25AEF3' />
          </linearGradient>

          <linearGradient
            id='server-top-grad'
            x1='0%'
            y1='0%'
            x2='100%'
            y2='100%'
          >
            <stop offset='0%' stopColor='#FFFFFF' />
            <stop offset='100%' stopColor='#F8FAFC' />
          </linearGradient>

          <linearGradient id='app-top-grad' x1='0%' y1='0%' x2='100%' y2='100%'>
            <stop offset='0%' stopColor='#FFFFFF' />
            <stop offset='100%' stopColor='#F8FAFC' />
          </linearGradient>
        </defs>

        {/* ===================== PIPE 1 (AI -> SERVER) ===================== */}
        <g>
          <path
            d={PIPE_1_PATH}
            transform='translate(0, 12)'
            fill='none'
            stroke='#94A3B8'
            strokeOpacity='0.22'
            strokeWidth='11'
            strokeLinecap='round'
            strokeLinejoin='round'
            filter='url(#iso-soft-shadow)'
          />
          <path
            d={PIPE_1_PATH}
            fill='none'
            stroke='#1E293B'
            strokeWidth='12'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
          <path
            d={PIPE_1_PATH}
            fill='none'
            stroke='#38BDF8'
            strokeWidth='8.5'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
          {/* Subtle animated energy dash flow */}
          <path
            d={PIPE_1_PATH}
            fill='none'
            stroke='#BAE6FD'
            strokeWidth='2.4'
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeDasharray={animate ? '8 20' : undefined}
            strokeOpacity={animate ? '0.85' : '0.4'}
          >
            {animate && (
              <animate
                attributeName='stroke-dashoffset'
                from='28'
                to='0'
                dur='1.1s'
                repeatCount='indefinite'
              />
            )}
          </path>

          {/* Glowing packets gliding AI -> Server */}
          {animate && (
            <>
              <g filter='url(#packet-glow)'>
                <circle
                  r='4.5'
                  fill='#FDE047'
                  stroke='#FFFFFF'
                  strokeWidth='1.5'
                >
                  <animateMotion
                    dur='3s'
                    repeatCount='indefinite'
                    begin='0s'
                    path={PIPE_1_PATH}
                    keyPoints='0;1'
                    keyTimes='0;1'
                    calcMode='spline'
                    keySplines='0.4 0 0.2 1'
                  />
                  <animate
                    attributeName='opacity'
                    values='0;1;1;0'
                    keyTimes='0;0.1;0.9;1'
                    dur='3s'
                    repeatCount='indefinite'
                    begin='0s'
                  />
                </circle>
              </g>
              <g filter='url(#packet-glow)'>
                <circle r='3.5' fill='#FFFFFF'>
                  <animateMotion
                    dur='3s'
                    repeatCount='indefinite'
                    begin='1.5s'
                    path={PIPE_1_PATH}
                    keyPoints='0;1'
                    keyTimes='0;1'
                    calcMode='spline'
                    keySplines='0.4 0 0.2 1'
                  />
                  <animate
                    attributeName='opacity'
                    values='0;0.95;0.95;0'
                    keyTimes='0;0.1;0.9;1'
                    dur='3s'
                    repeatCount='indefinite'
                    begin='1.5s'
                  />
                </circle>
              </g>
            </>
          )}
        </g>

        {/* ===================== BLOCK 1: AI NEURAL MODULE ===================== */}
        <g>
          <IsoBlock
            cx={170}
            cy={144}
            size={106}
            radius={18}
            depth={25}
            topFill='url(#ai-top-grad)'
            leftFill='#38BDF8'
            rightFill='#0EA5E9'
            shadowOffset={12}
          />

          <g transform='translate(170, 144) matrix(0.8660254, 0.5, -0.8660254, 0.5, 0, 0)'>
            {NEURAL_EDGES.map(([a, b], idx) => {
              const na = NEURAL_NODES[a]
              const nb = NEURAL_NODES[b]
              return (
                <line
                  key={`${a}-${b}`}
                  x1={na.x}
                  y1={na.y}
                  x2={nb.x}
                  y2={nb.y}
                  stroke='#FFFFFF'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeOpacity='0.82'
                >
                  {animate && (
                    <animate
                      attributeName='stroke-opacity'
                      values='0.5;1;0.5'
                      dur='3s'
                      begin={`${(idx % 6) * 0.35}s`}
                      repeatCount='indefinite'
                    />
                  )}
                </line>
              )
            })}

            {NEURAL_NODES.map((node) => (
              <g key={node.id}>
                {animate && node.accent && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r='6'
                    fill='#FEF08A'
                    opacity='0'
                  >
                    <animate
                      attributeName='r'
                      values='4.5;11;4.5'
                      dur='3s'
                      begin={`${node.delay}s`}
                      repeatCount='indefinite'
                    />
                    <animate
                      attributeName='opacity'
                      values='0;0.55;0'
                      dur='3s'
                      begin={`${node.delay}s`}
                      repeatCount='indefinite'
                    />
                  </circle>
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.accent ? 4.8 : 3.8}
                  fill={node.accent ? '#FDE047' : '#FFFFFF'}
                  stroke={node.accent ? '#CA8A04' : '#0284C7'}
                  strokeWidth='0.8'
                >
                  {animate && node.accent && (
                    <animate
                      attributeName='r'
                      values='4.6;5.8;4.6'
                      dur='3s'
                      begin={`${node.delay}s`}
                      repeatCount='indefinite'
                    />
                  )}
                </circle>
              </g>
            ))}
          </g>
        </g>

        {/* ===================== BLOCK 2: 2-TIER SERVER STACK ===================== */}
        <g>
          <IsoBlock
            cx={320}
            cy={232}
            size={104}
            radius={16}
            depth={24}
            topFill='#F8FAFC'
            leftFill='#F1F5F9'
            rightFill='#CBD5E1'
            shadowOffset={14}
          />

          <IsoBlock
            cx={320}
            cy={205}
            size={104}
            radius={16}
            depth={24}
            topFill='url(#server-top-grad)'
            leftFill='#F8FAFC'
            rightFill='#E2E8F0'
            showShadow={false}
          />

          {/* Top tier front-left slot + dual yellow LEDs */}
          <g transform='translate(275, 231) skewY(30)'>
            <rect
              x='-32'
              y='7'
              width='38'
              height='5.5'
              rx='2.75'
              fill='#E2E8F0'
              stroke='#1E293B'
              strokeWidth='1.5'
            />
            <rect
              x='18'
              y='6.5'
              width='8'
              height='6.5'
              rx='3.25'
              fill='#FACC15'
              stroke='#1E293B'
              strokeWidth='1.5'
            >
              {animate && (
                <animate
                  attributeName='fill'
                  values='#FACC15;#FEF08A;#FDE047;#FACC15'
                  dur='2.2s'
                  begin='0.2s'
                  repeatCount='indefinite'
                />
              )}
            </rect>
            <rect
              x='30'
              y='6.5'
              width='8'
              height='6.5'
              rx='3.25'
              fill='#FDE047'
              stroke='#1E293B'
              strokeWidth='1.5'
            >
              {animate && (
                <animate
                  attributeName='fill'
                  values='#FDE047;#EAB308;#FEF08A;#FDE047'
                  dur='2.2s'
                  begin='1.1s'
                  repeatCount='indefinite'
                />
              )}
            </rect>
          </g>

          {/* Bottom tier front-left slot + dual yellow LEDs */}
          <g transform='translate(275, 258) skewY(30)'>
            <rect
              x='-32'
              y='7'
              width='38'
              height='5.5'
              rx='2.75'
              fill='#E2E8F0'
              stroke='#1E293B'
              strokeWidth='1.5'
            />
            <rect
              x='18'
              y='6.5'
              width='8'
              height='6.5'
              rx='3.25'
              fill='#FDE047'
              stroke='#1E293B'
              strokeWidth='1.5'
            >
              {animate && (
                <animate
                  attributeName='fill'
                  values='#FDE047;#FEF08A;#EAB308;#FDE047'
                  dur='2.6s'
                  begin='0.8s'
                  repeatCount='indefinite'
                />
              )}
            </rect>
            <rect
              x='30'
              y='6.5'
              width='8'
              height='6.5'
              rx='3.25'
              fill='#FACC15'
              stroke='#1E293B'
              strokeWidth='1.5'
            >
              {animate && (
                <animate
                  attributeName='fill'
                  values='#FACC15;#EAB308;#FEF08A;#FACC15'
                  dur='2.6s'
                  begin='1.7s'
                  repeatCount='indefinite'
                />
              )}
            </rect>
          </g>
        </g>

        {/* ===================== BLOCK 3: WEB / MOBILE APP CARD ===================== */}
        <g>
          <IsoBlock
            cx={474}
            cy={316}
            size={108}
            radius={16}
            depth={17}
            topFill='url(#app-top-grad)'
            leftFill='#F8FAFC'
            rightFill='#E2E8F0'
            shadowOffset={12}
          />

          {/* Projected UI layout rotated -90 deg so header sits cleanly along top-left edge */}
          <g transform='translate(474, 316) matrix(0.8660254, 0.5, -0.8660254, 0.5, 0, 0) rotate(-90)'>
            <line
              x1='-52'
              y1='-30'
              x2='52'
              y2='-30'
              stroke='#1E293B'
              strokeWidth='1.8'
            />
            {/* Three clean sky window dots near the left corner */}
            <circle cx='-34' cy='-40' r='3.5' fill='#38BDF8' />
            <circle cx='-22' cy='-40' r='3.5' fill='#38BDF8' />
            <circle cx='-10' cy='-40' r='3.5' fill='#38BDF8' />

            {/* Sky primary highlight bar */}
            <rect
              x='-38'
              y='-16'
              width='44'
              height='9'
              rx='4.5'
              fill='#38BDF8'
            >
              {animate && (
                <animate
                  attributeName='opacity'
                  values='1;0.62;1'
                  dur='3s'
                  begin='1.8s'
                  repeatCount='indefinite'
                />
              )}
            </rect>

            {/* Gray skeleton lines */}
            <rect
              x='-38'
              y='0'
              width='74'
              height='8'
              rx='4'
              fill='#CBD5E1'
            >
              {animate && (
                <animate
                  attributeName='opacity'
                  values='0.9;0.45;0.9'
                  dur='3s'
                  begin='2.0s'
                  repeatCount='indefinite'
                />
              )}
            </rect>
            <rect
              x='-38'
              y='14'
              width='28'
              height='8'
              rx='4'
              fill='#CBD5E1'
            >
              {animate && (
                <animate
                  attributeName='opacity'
                  values='0.9;0.45;0.9'
                  dur='3s'
                  begin='2.15s'
                  repeatCount='indefinite'
                />
              )}
            </rect>
            <rect
              x='-4'
              y='14'
              width='22'
              height='8'
              rx='4'
              fill='#CBD5E1'
            >
              {animate && (
                <animate
                  attributeName='opacity'
                  values='0.9;0.45;0.9'
                  dur='3s'
                  begin='2.3s'
                  repeatCount='indefinite'
                />
              )}
            </rect>

            {/* Yellow tactile CTA pill button */}
            <rect
              x='-6'
              y='29'
              width='44'
              height='14'
              rx='7'
              fill='#FACC15'
            >
              {animate && (
                <animate
                  attributeName='fill'
                  values='#FACC15;#FEF08A;#FACC15'
                  dur='3s'
                  begin='2.4s'
                  repeatCount='indefinite'
                />
              )}
            </rect>
          </g>
        </g>

        {/* ===================== PIPE 2 (SERVER -> WEB APP) ===================== */}
        {/* Drawn after Block 3 so the pipe cleanly enters both front-left ports */}
        <g>
          <path
            d={PIPE_2_PATH}
            transform='translate(0, 12)'
            fill='none'
            stroke='#94A3B8'
            strokeOpacity='0.22'
            strokeWidth='11'
            strokeLinecap='round'
            strokeLinejoin='round'
            filter='url(#iso-soft-shadow)'
          />
          <path
            d={PIPE_2_PATH}
            fill='none'
            stroke='#1E293B'
            strokeWidth='12'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
          <path
            d={PIPE_2_PATH}
            fill='none'
            stroke='#38BDF8'
            strokeWidth='8.5'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
          <path
            d={PIPE_2_PATH}
            fill='none'
            stroke='#BAE6FD'
            strokeWidth='2.4'
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeDasharray={animate ? '8 20' : undefined}
            strokeOpacity={animate ? '0.85' : '0.4'}
          >
            {animate && (
              <animate
                attributeName='stroke-dashoffset'
                from='28'
                to='0'
                dur='1.1s'
                repeatCount='indefinite'
              />
            )}
          </path>

          {/* Glowing packets gliding Server -> App */}
          {animate && (
            <>
              <g filter='url(#packet-glow)'>
                <circle
                  r='4.5'
                  fill='#FDE047'
                  stroke='#FFFFFF'
                  strokeWidth='1.5'
                >
                  <animateMotion
                    dur='3s'
                    repeatCount='indefinite'
                    begin='0.9s'
                    path={PIPE_2_PATH}
                    keyPoints='0;1'
                    keyTimes='0;1'
                    calcMode='spline'
                    keySplines='0.4 0 0.2 1'
                  />
                  <animate
                    attributeName='opacity'
                    values='0;1;1;0'
                    keyTimes='0;0.1;0.9;1'
                    dur='3s'
                    repeatCount='indefinite'
                    begin='0.9s'
                  />
                </circle>
              </g>
              <g filter='url(#packet-glow)'>
                <circle r='3.5' fill='#FFFFFF'>
                  <animateMotion
                    dur='3s'
                    repeatCount='indefinite'
                    begin='2.4s'
                    path={PIPE_2_PATH}
                    keyPoints='0;1'
                    keyTimes='0;1'
                    calcMode='spline'
                    keySplines='0.4 0 0.2 1'
                  />
                  <animate
                    attributeName='opacity'
                    values='0;0.95;0.95;0'
                    keyTimes='0;0.1;0.9;1'
                    dur='3s'
                    repeatCount='indefinite'
                    begin='2.4s'
                  />
                </circle>
              </g>
            </>
          )}
        </g>
      </svg>
    </div>
  )
}
