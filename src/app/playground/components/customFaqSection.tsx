'use client'

import React, { useState, useEffect, useRef } from 'react'
import Modal from '@/components/modal'
import ChatBuble from './chatBuble'
import { FaArrowUp, FaTimes } from 'react-icons/fa'
import TactileButton from '@/components/ui/TactileButton'
import geminiClient from '@/services/gemini-client'

interface FaqItem {
  question: string
  answer: string
}

interface ChatMessage {
  text: string
  isUser: boolean
}

interface GeminiConfig {
  parts: { input: string; output: string }[]
  system_prompts: {
    faq_section: string
  }
}

interface CustomFaqSectionProps {
  geminiConfig: GeminiConfig | null
}

const CustomFaqSection: React.FC<CustomFaqSectionProps> = ({ geminiConfig }) => {
  const chatBoxRef = useRef<HTMLDivElement>(null)
  const inputChatBoxRef = useRef<HTMLTextAreaElement>(null)

  const [faqs, setFaqs] = useState<FaqItem[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newQuestion, setNewQuestion] = useState('')
  const [newAnswer, setNewAnswer] = useState('')
  const [faqError, setFaqError] = useState('')

  const [chatConversation, setChatConversation] = useState<ChatMessage[]>([])
  const [chatInput, setChatInput] = useState('')
  const [isChatAsking, setIsChatAsking] = useState(false)
  const [showBanner, setShowBanner] = useState(false)
  const [faqSystemPrompt, setFaqSystemPrompt] = useState('')

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedFaqs = sessionStorage.getItem('customFaqs')
      if (storedFaqs) {
        setFaqs(JSON.parse(storedFaqs))
      }

      const hasDismissedBanner = localStorage.getItem('hasDismissedFaqBanner')
      if (!hasDismissedBanner) {
        setShowBanner(true)
      }
    }
  }, [])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('customFaqs', JSON.stringify(faqs))
    }
  }, [faqs])

  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight
    }
  }, [chatConversation])

  useEffect(() => {
    if (geminiConfig) {
      setFaqSystemPrompt(geminiConfig.system_prompts.faq_section)
    }
  }, [geminiConfig])

  const handleAddFaq = () => {
    setFaqError('')
    if (faqs.length >= 3) {
      setFaqError('You can only add a maximum of 3 FAQ pairs.')
      return
    }

    if (newQuestion.trim() && newAnswer.trim()) {
      setFaqs([...faqs, { question: newQuestion, answer: newAnswer }])
      setNewQuestion('')
      setNewAnswer('')
      setIsModalOpen(false)
    }
  }

  const handleDeleteFaq = (index: number) => {
    const updatedFaqs = faqs.filter((_, i) => i !== index)
    setFaqs(updatedFaqs)
  }

  const handleChatInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setChatInput(e.target.value)
  }

  const handleChatKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !isChatAsking) {
      e.preventDefault()
      handleChatSubmit()
    }
  }

  const handleChatSubmit = async () => {
    if (!chatInput.trim() || isChatAsking) return

    const userQuestion = chatInput
    setChatConversation((prev) => [...prev, { text: userQuestion, isUser: true }])
    setChatInput('')
    setIsChatAsking(true)

    try {
      // Convert FAQs to ChatHistoryItem format
      const formattedFaqs = faqs.flatMap((faq) => [
        { role: 'user' as const, parts: [{ text: faq.question }] },
        { role: 'model' as const, parts: [{ text: faq.answer }] },
      ])

      // Convert current chatConversation to ChatHistoryItem format
      const currentChatHistory = chatConversation.map((msg) => ({
        role: msg.isUser ? 'user' : 'model',
        parts: [{ text: msg.text }],
      })) as { role: 'user' | 'model'; parts: { text: string }[] }[]

      // Combine formatted FAQs and current chat history
      const fullChatHistory = [...formattedFaqs, ...currentChatHistory]

      const FAQ_BOT_SYSTEM_INSTRUCTION = faqSystemPrompt

      const responseStream = await geminiClient.askGeminiStream(
        fullChatHistory,
        userQuestion,
        FAQ_BOT_SYSTEM_INSTRUCTION
      )

      let streamedAnswer = ''
      const reader = responseStream.getReader()
      const decoder = new TextDecoder()

      setChatConversation((prev) => [...prev, { text: '', isUser: false }])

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
                  setChatConversation((prev) => {
                    const lastMessage = prev[prev.length - 1]
                    if (!lastMessage.isUser) {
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
    } catch (error) {
      setChatConversation((prev) => [
        ...prev,
        { text: 'Something went wrong while fetching the answer.', isUser: false },
      ])
      console.error(error)
    } finally {
      setIsChatAsking(false)
    }
  }

  const handleDismissBanner = () => {
    setShowBanner(false)
    localStorage.setItem('hasDismissedFaqBanner', 'true')
  }

  return (
    <section id='faq-section' className='w-full'>
      <div className='flex flex-col-reverse gap-8 lg:flex-row'>
        {/* FAQ Chatbot Section (Main Content) */}
        <div className='flex w-full flex-col overflow-hidden rounded-3xl border-2 border-sky-300 border-b-4 border-b-sky-400 bg-white shadow-sm lg:w-3/4'>
          {showBanner && (
            <div className='flex items-center justify-between border-b-2 border-sky-200 bg-sky-100 px-4 py-2.5 text-xs font-bold text-sky-800'>
              <p>Welcome! Add custom FAQs to train your AI assistant.</p>
              <button
                onClick={handleDismissBanner}
                className='tactile-press flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 border-sky-200 border-b-4 border-b-sky-300 bg-white text-sky-700'
                aria-label='Dismiss onboarding banner'
              >
                <FaTimes className='h-3 w-3' />
              </button>
            </div>
          )}
          <div className='flex items-center justify-between border-b-2 border-sky-200 bg-sky-50 px-5 py-3.5'>
            <h2 className='text-sm font-extrabold text-gray-800'>
              Your Personalized AI Assistant
            </h2>
            <div className='flex items-center gap-1.5'>
              <span className='h-2 w-2 rounded-full bg-sky-500' />
              <span className='text-[11px] font-bold text-sky-700'>Online</span>
            </div>
          </div>
          <div
            ref={chatBoxRef}
            aria-live='polite'
            className='flex h-72 w-full flex-col overflow-y-auto overflow-x-hidden bg-white p-5 space-y-3.5'
          >
            {chatConversation.length === 0 ? (
              <p className='mt-4 text-center text-sm font-bold text-gray-500'>
                Add a few custom Q&amp;A pairs on the right, then test your
                grounded assistant here.
              </p>
            ) : (
              chatConversation.map((msg, idx) => (
                <ChatBuble
                  key={idx}
                  chat={msg.text}
                  isLoading={
                    isChatAsking &&
                    !msg.isUser &&
                    idx === chatConversation.length - 1
                  }
                  isUser={msg.isUser}
                />
              ))
            )}
          </div>
          <div
            className='flex w-full cursor-text items-center justify-center border-t-2 border-gray-100 bg-white p-3.5'
            onClick={() => inputChatBoxRef.current?.focus()}
          >
            <form
              className='flex w-full items-center gap-2'
              onSubmit={(e) => {
                e.preventDefault()
                handleChatSubmit()
              }}
            >
              <textarea
                ref={inputChatBoxRef}
                className='w-full flex-1 resize-none rounded-2xl border-2 border-gray-200 bg-gray-50 px-4 py-2.5 text-xs font-bold text-gray-700 focus:border-sky-400 focus:bg-white focus:outline-none'
                placeholder={
                  isChatAsking
                    ? 'Looking for the answer'
                    : 'Ask about your custom FAQs...'
                }
                onChange={handleChatInputChange}
                onKeyPress={handleChatKeyPress}
                value={chatInput}
                rows={1}
              />
              <button
                className='tactile-press cursor-pointer rounded-2xl border-2 border-sky-600 border-b-4 border-b-sky-700 bg-sky-500 px-5 py-2.5 text-white hover:bg-sky-400 disabled:cursor-not-allowed disabled:border-gray-400 disabled:bg-gray-300'
                type='submit'
                disabled={isChatAsking || chatInput.length === 0}
                aria-label='Send message'
              >
                <FaArrowUp />
              </button>
            </form>
          </div>
        </div>

        {/* FAQ Management Sidebar */}
        <div className='w-full space-y-6 lg:w-1/4'>
          <div className='rounded-2xl border-2 border-gray-200 border-b-4 border-b-gray-300 bg-white p-6'>
            <h2 className='mb-4 text-xl font-extrabold text-gray-800'>
              Manage FAQs
            </h2>
            <TactileButton
              variant='primary'
              size='md'
              fullWidth
              onClick={() => setIsModalOpen(true)}
            >
              Add New FAQ
            </TactileButton>
            {faqError && (
              <p className='mt-2 text-xs font-bold text-red-500'>{faqError}</p>
            )}
          </div>

          <div className='rounded-2xl border-2 border-gray-200 border-b-4 border-b-gray-300 bg-white p-6'>
            <h3 className='mb-4 text-lg font-extrabold text-gray-800'>
              Current FAQs ({faqs.length}/3)
            </h3>
            {faqs.length === 0 ? (
              <p className='text-sm font-bold text-gray-500'>
                No FAQs added yet. Click &quot;Add New FAQ&quot; to get started!
              </p>
            ) : (
              <div className='space-y-3'>
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className='rounded-xl border-2 border-gray-200 border-b-4 border-b-gray-300 bg-gray-50 p-3'
                  >
                    <div className='mb-2 flex items-start justify-between'>
                      <h4 className='text-sm font-extrabold text-gray-800'>
                        Q: {faq.question}
                      </h4>
                      <button
                        onClick={() => handleDeleteFaq(index)}
                        className='tactile-press ml-2 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 border-gray-200 border-b-4 border-b-gray-300 bg-white text-red-500'
                        aria-label='Delete FAQ'
                      >
                        <FaTimes className='h-3 w-3' />
                      </button>
                    </div>
                    <p className='text-xs leading-relaxed text-gray-600'>
                      A: {faq.answer.substring(0, 100)}
                      {faq.answer.length > 100 ? '...' : ''}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal for adding new FAQ */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <div className='p-6'>
          <h2 className='mb-4 text-xl font-extrabold text-gray-800'>
            Add New FAQ
          </h2>
          <div className='space-y-4'>
            <div>
              <label
                htmlFor='question'
                className='mb-1 block text-xs font-extrabold uppercase tracking-wider text-gray-600'
              >
                Question
              </label>
              <textarea
                id='question'
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                className='w-full resize-none rounded-2xl border-2 border-gray-200 bg-gray-50 p-3 text-sm font-bold text-gray-700 focus:border-sky-400 focus:bg-white focus:outline-none'
                rows={2}
                placeholder='Enter your question here...'
              />
            </div>
            <div>
              <label
                htmlFor='answer'
                className='mb-1 block text-xs font-extrabold uppercase tracking-wider text-gray-600'
              >
                Answer
              </label>
              <textarea
                id='answer'
                value={newAnswer}
                onChange={(e) => setNewAnswer(e.target.value)}
                className='w-full resize-none rounded-2xl border-2 border-gray-200 bg-gray-50 p-3 text-sm font-bold text-gray-700 focus:border-sky-400 focus:bg-white focus:outline-none'
                rows={4}
                placeholder='Enter the answer here...'
              />
            </div>
          </div>
          <div className='mt-6 flex justify-end gap-3'>
            <TactileButton
              variant='secondary'
              size='md'
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </TactileButton>
            <TactileButton
              variant='primary'
              size='md'
              onClick={handleAddFaq}
              disabled={!newQuestion.trim() || !newAnswer.trim()}
              className='disabled:cursor-not-allowed disabled:border-gray-400 disabled:bg-gray-300'
            >
              Add FAQ
            </TactileButton>
          </div>
        </div>
      </Modal>
    </section>
  )
}

export default CustomFaqSection
