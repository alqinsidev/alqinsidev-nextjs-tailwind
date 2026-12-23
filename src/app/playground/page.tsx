'use client'

import React, { useEffect, useState } from 'react'
import PersonalBotSection from './components/personalBotSection'
import CustomFaqSection from './components/customFaqSection'
import geminiClient from '@/services/gemini-client'

interface GeminiConfig {
  parts: { input: string; output: string }[]
  system_prompts: {
    faq_section: string
  }
  last_indexed?: string
}

const PlaygroundPage = () => {
  const [geminiConfig, setGeminiConfig] = useState<GeminiConfig | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const config = await geminiClient.getConfig()
        setGeminiConfig(config)
      } catch (err) {
        setError('Failed to load Gemini configuration.')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchConfig()
  }, [])

  if (loading) {
    return (
      <div className='flex min-h-screen w-full items-center justify-center bg-sky-100 pt-20'>
        <div className='h-12 w-12 animate-spin rounded-full border-b-4 border-sky-500'></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className='flex min-h-screen w-full items-center justify-center bg-sky-100 pt-20 text-sm font-bold text-red-500'>
        {error}
      </div>
    )
  }

  return (
    <div className='min-h-screen w-full border-b-4 border-sky-300 bg-sky-100 pt-20'>
      <div className='mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 py-12 md:px-6 md:py-16'>
        <PersonalBotSection geminiConfig={geminiConfig} />
        <CustomFaqSection geminiConfig={geminiConfig} />
      </div>
    </div>
  )
}

export default PlaygroundPage
