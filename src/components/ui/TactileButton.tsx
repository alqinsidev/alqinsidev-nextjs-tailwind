'use client'

import { ReactNode, ButtonHTMLAttributes } from 'react'

type Props = {
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  icon?: ReactNode
} & ButtonHTMLAttributes<HTMLButtonElement>

const variants: Record<NonNullable<Props['variant']>, string> = {
  primary: 'pill-btn-primary',
  secondary: 'pill-btn-secondary',
  accent: 'pill-btn-accent',
  ghost: 'pill-btn-neutral',
}

const sizes: Record<NonNullable<Props['size']>, string> = {
  sm: 'px-4 py-2 text-[11px]',
  md: 'px-6 py-3 text-xs',
  lg: 'px-7 py-3.5 text-sm',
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
      className={`pill-btn ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {icon}
      {children}
    </button>
  )
}
