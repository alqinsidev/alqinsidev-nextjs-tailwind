import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'AI assistants, high-traffic Go backends, and web and mobile apps built by Padlan Alqinsi.',
}

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
