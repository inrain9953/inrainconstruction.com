import { useEffect, useState } from 'react'
import Image from 'next/image'
import CallIcon from '@mui/icons-material/Call'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import { Call } from './Tracking/Call'
import { Whatsapp } from './Tracking/Whatsapp'
import ChatUI from './ChatBotUI'
import useChat from './UseChat'

const PHONE_URL = 'tel:+919910220794'
const WHATSAPP_URL = 'https://wa.me/919910220794'

const PopUp = () => {
  const [isOpen, setIsOpen] = useState(false)
  const chat = useChat('/api/ask')

  const toggleChat = () => setIsOpen(open => !open)
  const closeChat = () => setIsOpen(false)

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = e => e.key === 'Escape' && setIsOpen(false)
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  // On mobile the panel is a bottom sheet, so stop the page scrolling behind it
  useEffect(() => {
    if (!isOpen || !window.matchMedia('(max-width: 767px)').matches) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [isOpen])

  return (
    <section>
      {/* Chat toggle */}
      <div className='fixed floating bottom-32 md:bottom-36 right-7 md:right-10 z-50 flex flex-col items-end gap-1'>
        {!isOpen && (
          <span className='rounded-xl bg-sky-500 px-2 py-1 text-xs'>
            Ask InRain
          </span>
        )}
        <button
          type='button'
          onClick={toggleChat}
          aria-label={isOpen ? 'Close chat' : 'Open chat'}
          aria-expanded={isOpen}
          aria-controls='inrain-chat'
          className='rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2'
        >
          <Image
            className='rounded-full border-2 border-black'
            src='/ai-bot.webp'
            alt=''
            height={60}
            width={60}
          />
        </button>
      </div>

      {/* Call */}
      <a
        onClick={Call}
        href={PHONE_URL}
        aria-label='Call us'
        className='fixed bottom-16 md:bottom-20 right-7 md:right-10 z-30 flex h-16 w-16 items-center justify-center rounded-full bg-sky-500'
      >
        <CallIcon fontSize='medium' />
      </a>

      {/* WhatsApp */}
      <a
        onClick={Whatsapp}
        href={WHATSAPP_URL}
        target='_blank'
        rel='noopener noreferrer'
        aria-label='Chat on WhatsApp'
        className='fixed bottom-16 md:bottom-20 left-7 md:left-10 z-30 flex h-16 w-16 items-center justify-center rounded-full bg-green-500'
      >
        <WhatsAppIcon fontSize='medium' />
      </a>

      {/* Chat panel: bottom sheet on mobile, floating card on desktop */}
      <div
        id='inrain-chat'
        role='dialog'
        aria-label='Chat with InRain'
        aria-hidden={!isOpen}
        className={`fixed inset-x-0 bottom-0 z-[60] h-[85dvh] overflow-hidden rounded-t-2xl border border-gray-200 bg-white shadow-2xl transition-[opacity,transform,visibility] duration-200 motion-reduce:transition-none md:inset-x-auto md:bottom-20 md:right-28 md:h-[min(640px,calc(100dvh-7rem))] md:w-[400px] md:rounded-2xl ${
          isOpen
            ? 'visible translate-y-0 opacity-100'
            : 'invisible translate-y-4 opacity-0'
        }`}
      >
        <ChatUI {...chat} isOpen={isOpen} onClose={closeChat} />
      </div>
    </section>
  )
}

export default PopUp
