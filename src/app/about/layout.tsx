import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
  description:
    'About Padlan Alqinsi, a Full-Stack AI Engineer building LLM workflows, Go and Python backends, and Next.js web apps.',
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
