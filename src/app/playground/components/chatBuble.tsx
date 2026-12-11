'use client'

import React from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { motion } from 'framer-motion'
import remarkBreaks from 'remark-breaks'

interface ChatBubleProps {
  chat: string
  isLoading: boolean
  isUser?: boolean // Add isUser prop
}

const ChatBuble: React.FC<ChatBubleProps> = ({
  chat,
  isLoading,
  isUser = false,
}) => {
  const isBot = !isUser // Determine if it's a bot message

  const chatBubbleVariants = {
    init: {
      opacity: 0,
    },
    steady: {
      opacity: 1,
    },
    steadyBot: {
      // Renamed from steadyGemini
      opacity: 1,
      transition: {
        delay: 0.3,
      },
    },
  }
  return (
    <motion.div
      variants={chatBubbleVariants}
      initial='init'
      animate={isBot ? 'steadyBot' : 'steady'} // Use isBot
      className={`flex w-full items-start ${isUser ? 'justify-end' : 'justify-start'}`} // Adjust justify based on isUser
    >
      <div
        className={
          isBot
            ? 'max-w-[85%] rounded-2xl border-2 border-gray-200 border-b-4 border-b-gray-300 bg-gray-100 px-4 py-3 text-xs leading-relaxed text-gray-800 md:text-sm'
            : 'max-w-[82%] rounded-2xl border-2 border-sky-600 border-b-4 border-b-sky-700 bg-sky-500 px-4 py-3 text-xs font-semibold text-white md:text-sm'
        } // Adjust styling based on isBot
      >
        {isLoading ? (
          <p className='text-sm font-bold opacity-70'>
            please wait
            {'..........'.split('').map((char, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.4 }}
              >
                {char}
              </motion.span>
            ))}
          </p>
        ) : (
          <ReactMarkdown
            remarkPlugins={[remarkGfm, remarkBreaks]}
            components={{
              p: ({ ...props }) => (
                <p className='pb-2 text-sm leading-relaxed last:pb-0' {...props} />
              ),
              a: ({ ...props }) => (
                <a className='font-bold underline' {...props} />
              ),
              li: ({ ...props }) => <li className='text-sm leading-relaxed' {...props} />,
              ul: ({ ...props }) => (
                <ul className='pb-2 text-sm leading-relaxed last:pb-0' {...props} />
              ),
            }}
          >
            {chat}
          </ReactMarkdown>
        )}
      </div>
    </motion.div>
  )
}

export default ChatBuble
