import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { TypeAnimation } from 'react-type-animation'
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward'
import CloseIcon from '@mui/icons-material/Close'
import ChatMessage from '../components/ChatMessage'

const SUGGESTIONS = [
  'What does InRain do?',
  'How do I get started?',
  'What are the benefits of rainwater harvesting?',
]

// Fills whatever container it is placed in (the panel in PopUp sets the size)
export default function ChatUI ({
  messages,
  input,
  setInput,
  isLoading,
  handleSubmit,
  messagesEndRef,
  isOpen,
  onClose
}) {
  const inputRef = useRef(null)
  const canSend = input.trim().length > 0 && !isLoading

  // Focus the input on desktop when the panel opens or a reply arrives.
  // Skipped on mobile so the keyboard doesn't pop up and cover the chat.
  useEffect(() => {
    if (
      isOpen &&
      !isLoading &&
      window.matchMedia('(min-width: 768px)').matches
    ) {
      inputRef.current?.focus()
    }
  }, [isOpen, isLoading])

  const pickSuggestion = text => {
    setInput(text)
    inputRef.current?.focus()
  }

  return (
    <div className='flex h-full flex-col text-gray-900'>
      {/* Header */}
      <header className='flex items-center gap-3 border-b border-gray-200 px-4 py-3'>
        <Image
          src='/ai-bot.webp'
          alt=''
          height={40}
          width={40}
          className='h-10 w-10 rounded-full object-cover'
        />
        <div className='flex-1 leading-tight'>
          <p className='text-sm font-semibold'>InRain Assistant</p>
          <p className='flex items-center gap-1.5 text-xs text-gray-500'>
            <span className='h-1.5 w-1.5 rounded-full bg-emerald-500' />
            Online
          </p>
        </div>
        <button
          type='button'
          onClick={onClose}
          aria-label='Close chat'
          className='rounded-full p-2 text-gray-500 transition hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500'
        >
          <CloseIcon fontSize='small' />
        </button>
      </header>

      {/* Messages */}
      <div
        className='flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4'
        role='log'
        aria-live='polite'
      >
        {messages.length === 0 && !isLoading ? (
          <div className='flex h-full flex-col items-center justify-center gap-5 text-center'>
            <p className='text-lg font-medium'>
              <TypeAnimation
                sequence={['Hi! Ask InRain', 3000]}
                repeat={Infinity}
              />
            </p>
            <div className='flex flex-wrap justify-center gap-2'>
              {SUGGESTIONS.map(s => (
                <button
                  key={s}
                  type='button'
                  onClick={() => pickSuggestion(s)}
                  className='rounded-full border border-gray-300 px-3.5 py-1.5 text-sm text-gray-700 transition hover:border-sky-500 hover:text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500'
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((message, i) => (
            <ChatMessage key={i} message={message} isBot={message.isBot} />
          ))
        )}

        {isLoading && (
          <div
            className='flex items-center gap-1.5 px-1 py-2'
            aria-label='InRain is typing'
          >
            {[0, 150, 300].map(delay => (
              <span
                key={delay}
                className='h-2 w-2 animate-bounce rounded-full bg-gray-400'
                style={{ animationDelay: `${delay}ms` }}
              />
            ))}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className='border-t border-gray-200 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]'
      >
        <div className='relative'>
          <input
            ref={inputRef}
            type='text'
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder='Ask me anything about InRain...'
            disabled={isLoading}
            enterKeyHint='send'
            autoComplete='off'
            aria-label='Message'
            // text-base on mobile stops iOS Safari zooming in on focus
            className='w-full rounded-xl border border-gray-300 bg-white py-3.5 pl-4 pr-14 text-base text-gray-900 placeholder:text-gray-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30 disabled:bg-gray-50 md:text-sm'
          />
          <button
            type='submit'
            disabled={!canSend}
            aria-label='Send message'
            className='absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg bg-sky-500 text-white transition hover:bg-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400'
          >
            <ArrowUpwardIcon fontSize='small' />
          </button>
        </div>
      </form>
    </div>
  )
}
