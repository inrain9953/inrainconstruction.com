import { useCallback, useEffect, useRef, useState } from 'react'

const ERROR_TEXT = 'Sorry, something went wrong. Please try again.'

export default function useChat (endpoint = '/api/ask') {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  // Scroll to the newest message whenever the list or loading state changes
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isLoading])

  const handleSubmit = useCallback(
    async e => {
      e?.preventDefault()
      const question = input.trim()
      if (!question || isLoading) return

      // Show the question and clear the box immediately
      setMessages(prev => [...prev, { text: question, isBot: false }])
      setInput('')
      setIsLoading(true)

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question })
        })
        if (!response.ok) throw new Error(`Request failed: ${response.status}`)

        const { answer, sources } = await response.json()
        setMessages(prev => [
          ...prev,
          { text: answer || ERROR_TEXT, isBot: true, sources }
        ])
      } catch (error) {
        console.error(error)
        setMessages(prev => [...prev, { text: ERROR_TEXT, isBot: true }])
      } finally {
        setIsLoading(false)
      }
    },
    [input, isLoading, endpoint]
  )

  return {
    messages,
    input,
    setInput,
    isLoading,
    handleSubmit,
    messagesEndRef
  }
}
