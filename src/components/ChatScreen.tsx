import { useState, useEffect, useRef } from 'react'
import MessageBubble from './MessageBubble'
import TypingIndicator from './TypingIndicator'
import FinalQuestion from './FinalQuestion'
import { chatMessages } from '../data/messages'
import { playSound } from '../hooks/useSound'

export default function ChatScreen() {
  const [visibleMessages, setVisibleMessages] = useState<string[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const [showQuestion, setShowQuestion] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }

  useEffect(() => {
    let cancelled = false
    let currentIndex = 0

    const showNextMessage = () => {
      if (cancelled || currentIndex >= chatMessages.length) {
        if (!cancelled && currentIndex >= chatMessages.length) {
          setTimeout(() => {
            if (!cancelled) setShowQuestion(true)
          }, 800)
        }
        return
      }

      setIsTyping(true)
      playSound('typing.mp3', 0.2)

      const typingDuration = 1200 + Math.random() * 800

      setTimeout(() => {
        if (cancelled) return
        setIsTyping(false)

        const msg = chatMessages[currentIndex]
        setVisibleMessages((prev) => [...prev, msg])
        playSound('message-pop.mp3', 0.3)
        currentIndex++

        setTimeout(() => showNextMessage(), 600 + Math.random() * 400)
      }, typingDuration)
    }

    setTimeout(() => showNextMessage(), 500)

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [visibleMessages, isTyping, showQuestion])

  return (
    <div className="h-full flex flex-col" style={{ backgroundColor: '#1f0610' }}>
      {/* Header */}
      <div
        className="flex items-center gap-4 px-5 py-5 shadow-md z-10"
        style={{ background: 'linear-gradient(90deg, #4a1228, #3d1225)' }}
      >
        {/* Back arrow */}
        <svg className="w-6 h-6 shrink-0" style={{ color: '#f0a0b5' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>

        {/* Avatar */}
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-xl shrink-0"
          style={{ background: 'linear-gradient(135deg, #c2185b, #e91e63)' }}
        >
          💖
        </div>

        {/* Name & status */}
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-lg truncate leading-tight" style={{ color: '#ffd6e0' }}>Tomatito 💖</p>
          <p className="text-sm leading-tight mt-0.5" style={{ color: '#f0a0b5' }}>en línea</p>
        </div>

        {/* Icons */}
        <svg className="w-6 h-6 shrink-0 mr-2" style={{ color: '#f0a0b5' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
        <svg className="w-6 h-6 shrink-0 mr-1" style={{ color: '#f0a0b5' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      </div>

      {/* Chat area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto chat-scroll wa-bg"
      >
        <div className="py-6 px-4 min-h-full flex flex-col justify-end">
          {/* Date chip */}
          <div className="flex justify-center my-5">
            <span
              className="text-xs px-4 py-2 rounded-lg shadow-sm font-medium"
              style={{ background: 'linear-gradient(135deg, #3d1225, #351020)', color: '#f0a0b5' }}
            >
              14 de febrero 💘
            </span>
          </div>

          {visibleMessages.map((msg, i) => (
            <MessageBubble key={i} text={msg} isFirst={i === 0} />
          ))}

          {isTyping && <TypingIndicator />}

          {showQuestion && <FinalQuestion />}

          <div className="h-6 shrink-0" />
        </div>
      </div>

      {/* Bottom bar - taller, more breathing room */}
      <div
        className="flex items-center gap-3 px-4 py-4"
        style={{ background: 'linear-gradient(90deg, #4a1228, #3d1225)' }}
      >
        <div className="flex items-center">
          <svg className="w-7 h-7 ml-2" style={{ color: '#f0a0b5' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div
          className="flex-1 rounded-3xl px-9 py-3.5 text-base"
          style={{ backgroundColor: '#3d1225', color: '#f0a0b5' }}
        >
          Mensaje
        </div>
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
          style={{ background: 'linear-gradient(135deg, #e91e63, #c2185b)' }}
        >
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
          </svg>
        </div>
      </div>
    </div>
  )
}
