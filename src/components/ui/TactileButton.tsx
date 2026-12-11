'use client'

import { ReactNode, ButtonHTMLAttributes } from 'react'

type Props = {
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  icon?: ReactNode
} & ButtonHTMLAttributes<HTMLButtonElement>

const variants: Record<NonNullable<Props['variant']>, string> = {
  primary:
    'bg-sky-500 hover:bg-sky-400 text-white border-2 border-sky-600 border-b-4 border-b-sky-700',
  secondary:
    'bg-white hover:bg-sky-50 text-sky-600 border-2 border-sky-200 border-b-4 border-b-sky-300',
  accent:
    'bg-yellow-400 hover:bg-yellow-300 text-gray-800 border-2 border-yellow-500 border-b-4 border-b-yellow-600',
  ghost:
    'bg-transparent hover:bg-gray-100 text-gray-600 border-2 border-transparent hover:border-gray-200',
}

const sizes: Record<NonNullable<Props['size']>, string> = {
  sm: 'px-4 py-2 text-xs rounded-xl',
  md: 'px-6 py-3 text-sm rounded-2xl',
  lg: 'px-8 py-4 text-base rounded-2xl',
}

export default function TactileButton({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  icon,
  className = '',
  children,
  ...rest
}: Props) {
  return (
    <button
      className={`tactile-press inline-flex cursor-pointer select-none items-center justify-center gap-2.5 font-extrabold uppercase tracking-wider focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {icon}
      {children}
    </button>
  )
}
