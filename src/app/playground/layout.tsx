import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Playground',
  description:
    'Interactive Gemini chat and custom FAQ sandbox built by Padlan Alqinsi.',
}

export default function PlaygroundLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
