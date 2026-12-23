'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import ChatBuble from './chatBuble'
import { FaArrowUp } from 'react-icons/fa'
import { FaRobot } from 'react-icons/fa6'
import geminiClient from '@/services/gemini-client'
import { sendGTMEvent } from '@next/third-parties/google'

interface QuestionForm {
  question: string
}

interface GeminiConfig {
  parts: { input: string; output: string }[]
  system_prompts: {
    faq_section: string
  }
  last_indexed?: string
}

interface PersonalBotSectionProps {
  geminiConfig: GeminiConfig | null
}

const fadeVariants = {
  start: {
    opacity: 0,
    y: 12,
  },
  end: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
}

const PersonalBotSection: React.FC<PersonalBotSectionProps> = ({
  geminiConfig,
}) => {
  const chatBox = useRef<HTMLDivElement>(null)
  const inputChatBox = useRef<HTMLTextAreaElement>(null)
  const [isAsking, setIsAsking] = useState<boolean>(false)
  const [formData, setFormData] = useState<QuestionForm>({ question: '' })
  interface PersonalBotChatMessage {
    text: string
    isUser: boolean
  }

  const [conversation, setConversation] = useState<PersonalBotChatMessage[]>([
    { text: 'Ask something about Padlan', isUser: false },
  ])
  const [parts, setParts] = useState<string[]>([]) // This will store raw strings for now, to be converted to ChatHistoryItem
  const [preloadedHistory, setPreloadedHistory] = useState<
    { role: 'user' | 'model'; parts: { text: string }[] }[]
  >([])

  const PERSONAL_BOT_SYSTEM_INSTRUCTION =
    'You are padlan personal assistant that can speak english or bahasa indonesia based on user input. Give your answer using markdown format. Answer user question based on the data, Always give a suggestion by giving 1 or 2 follow up question on the end of your answer to living the conversation. Also use emoticon to give a humble persona'

  useEffect(() => {
    if (chatBox.current) {
      chatBox.current.scrollTop = chatBox.current?.scrollHeight
    }
  }, [conversation])

  useEffect(() => {
    if (geminiConfig) {
      const formattedPreloadedParts = geminiConfig.parts.flatMap(
        ({ input, output }) => [
          { role: 'user' as const, parts: [{ text: input }] },
          { role: 'model' as const, parts: [{ text: output }] },
        ]
      )
      setPreloadedHistory(formattedPreloadedParts)
    }
  }, [geminiConfig])

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }))
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !isAsking) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement> | React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    let eventSuccess = true
    e.preventDefault()
    setIsAsking(true)

    const userQuestion = formData.question
    setConversation((prev) => [...prev, { text: userQuestion, isUser: true }]) // Append user question first
    setFormData({ question: '' })

    // Convert current conversation parts to ChatHistoryItem format for Gemini
    const currentChatHistoryForGemini = parts.map((text, idx) => ({
      role: idx % 2 === 0 ? 'user' : 'model', // Assuming even indices are user, odd are model
      parts: [{ text: text }],
    })) as { role: 'user' | 'model'; parts: { text: string }[] }[]

    // Combine preloaded history with current chat history
    const fullChatHistory = [...preloadedHistory, ...currentChatHistoryForGemini]

    try {
      const responseStream = await geminiClient.askGeminiStream(
        fullChatHistory,
        userQuestion,
        PERSONAL_BOT_SYSTEM_INSTRUCTION
      )

      let streamedAnswer = ''
      const reader = responseStream.getReader()
      const decoder = new TextDecoder()

      // Append an empty message for the answer
      setConversation((prev) => [...prev, { text: '', isUser: false }])

      try {
        let reading = true
        while (reading) {
          const { done, value } = await reader.read()
          if (done) {
            reading = false
            break
          }

          const chunk = decoder.decode(value)
          const lines = chunk.split('\n')

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6)
              if (data === '[DONE]') {
                reading = false
                break
              }
              try {
                const parsed = JSON.parse(data)
                if (parsed.text) {
                  streamedAnswer += parsed.text
                  setConversation((prev) => {
                    const lastMessage = prev[prev.length - 1]
                    if (lastMessage && !lastMessage.isUser) {
                      return [
                        ...prev.slice(0, -1),
                        { text: streamedAnswer, isUser: false },
                      ]
                    }
                    return [...prev, { text: streamedAnswer, isUser: false }]
                  })
                }
              } catch {
                // Ignore parse errors for incomplete JSON
              }
            }
          }
        }
      } finally {
        reader.releaseLock()
      }

      // Update parts for next turn
      setParts((prev) => [...prev, userQuestion, streamedAnswer])
    } catch (error) {
      eventSuccess = false
      setConversation((prev) => [
        ...prev,
        { text: 'Something went wrong', isUser: false },
      ])
      console.error(error)
    } finally {
      sendGTMEvent({
        event: 'btn_playground_ask_ai_clicked',
        value: eventSuccess,
      })
      setIsAsking(false)
    }
  }

  return (
    <motion.section
      variants={fadeVariants}
      initial='start'
      animate='end'
      className='mx-auto flex w-full max-w-xl flex-col gap-5'
    >
      <div className='flex items-center gap-3'>
        <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border-b-4 border-sky-700 bg-sky-500 text-white'>
          <FaRobot />
        </div>
        <div>
          <h2 className='text-base font-extrabold text-gray-800'>
            Interactive AI Assistant Sandbox
          </h2>
          <p className='text-[11px] font-extrabold uppercase tracking-wider text-sky-700'>
            Streaming Q&amp;A Powered by Gemini
          </p>
        </div>
      </div>

      <div className='rounded-2xl border-2 border-sky-200 border-b-4 border-b-sky-300 bg-sky-50 p-4 text-sm leading-relaxed text-gray-600'>
        Powered by <span className='font-bold text-gray-800'>Gemini</span>{' '}
        streaming over SSE. Ask about my experience, stack, or projects, or try
        the latest version at{' '}
        <a
          href='https://mavis.alqinsidev.net'
          target='_blank'
          rel='noopener noreferrer'
          className='font-extrabold text-sky-700 underline hover:text-sky-800'
        >
          mavis.alqinsidev.net
        </a>
        .
      </div>

      <div className='w-full overflow-hidden rounded-3xl border-2 border-sky-300 border-b-4 border-b-sky-400 bg-white shadow-sm'>
        <div className='flex items-center justify-between border-b-2 border-sky-200 bg-sky-50 px-5 py-3.5'>
          <div className='flex items-center gap-3'>
            <div className='flex h-10 w-10 items-center justify-center rounded-2xl border-b-4 border-sky-700 bg-sky-500 text-white'>
              <FaRobot />
            </div>
            <div>
              <p className='text-sm font-extrabold text-gray-800'>MAVIS v2</p>
              <div className='flex items-center gap-1.5'>
                <span className='h-2 w-2 rounded-full bg-sky-500' />
                <span className='text-[11px] font-bold text-sky-700'>
                  Online
                </span>
              </div>
            </div>
          </div>
          {geminiConfig?.last_indexed && (
            <span className='font-mono text-[11px] font-semibold text-gray-500'>
              Last indexed: {geminiConfig.last_indexed}
            </span>
          )}
        </div>

        <div
          ref={chatBox}
          aria-live='polite'
          className='flex h-72 w-full flex-col overflow-y-auto overflow-x-hidden bg-white p-5 space-y-3.5'
        >
          {conversation.map((msg, idx) => (
            <ChatBuble
              key={idx}
              chat={msg.text}
              isLoading={isAsking && !msg.isUser && idx === conversation.length - 1}
              isUser={msg.isUser}
            />
          ))}
        </div>

        <div
          className='flex w-full cursor-text items-center justify-center border-t-2 border-gray-100 bg-white p-3.5'
          onClick={() => inputChatBox.current?.focus()}
        >
          <form
            className='flex w-full items-center gap-2'
            onSubmit={handleSubmit}
          >
            <textarea
              ref={inputChatBox}
              className='w-full flex-1 resize-none rounded-2xl border-2 border-gray-200 bg-gray-50 px-4 py-2.5 text-xs font-bold text-gray-700 focus:border-sky-400 focus:bg-white focus:outline-none'
              placeholder={
                isAsking ? 'Looking for the answer' : 'Who is Padlan?'
              }
              name='question'
              onChange={handleChange}
              onKeyPress={handleKeyPress}
              value={formData.question}
              rows={1}
            />
            <button
              className='tactile-press cursor-pointer rounded-2xl border-2 border-sky-600 border-b-4 border-b-sky-700 bg-sky-500 px-5 py-2.5 text-white hover:bg-sky-400 disabled:cursor-not-allowed disabled:border-gray-400 disabled:bg-gray-300'
              type='submit'
              disabled={isAsking || formData.question.length === 0}
              aria-label='Send message'
            >
              <FaArrowUp />
            </button>
          </form>
        </div>
      </div>

      <p className='text-xs leading-relaxed text-gray-600'>
        Explore another Gemini backend experiment in my{' '}
        <a
          href='https://github.com/alqinsidev/go-gemini-sandbox'
          target='_blank'
          rel='noopener noreferrer'
          className='font-extrabold text-sky-700 hover:underline'
        >
          Go Gemini Sandbox repo
        </a>
        .
      </p>
    </motion.section>
  )
}

export default PersonalBotSection
