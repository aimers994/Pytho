import { useRef, useEffect, useState } from 'react'
import type { Message } from '../hooks/useAITutor'

interface AIPanelProps {
  messages: Message[]
  isThinking: boolean
  onAsk: (question: string) => void
}

export function AIPanel({ messages, isThinking, onAsk }: AIPanelProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [input, setInput] = useState('')

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isThinking])

  const handleSend = () => {
    const q = input.trim()
    if (!q || isThinking) return
    setInput('')
    onAsk(q)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const QUICK_QUESTIONS = [
    'What does this code do?',
    'Why am I getting this error?',
    'What should I try next?',
    'Explain line by line',
  ]

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Messages */}
      <div style={{ flex: 1, overflow: 'auto', padding: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {/* Intro hint */}
        <div style={{
          background: '#1e3a1e',
          border: '1px solid #4ec9b0',
          borderRadius: 4,
          padding: '8px 10px',
          fontSize: 11,
          color: '#4ec9b0',
          lineHeight: '16px',
        }}>
          I can see your code at all times. Run it first, then ask me anything.
        </div>

        {messages.map(msg => (
          <div
            key={msg.id}
            style={{
              fontSize: 12,
              lineHeight: '18px',
              borderRadius: 6,
              padding: '8px 10px',
              maxWidth: '95%',
              alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
              background: msg.role === 'user' ? 'var(--bg-success)' : 'var(--bg-info)',
              color: msg.role === 'user' ? '#c3e6c3' : '#cce5ff',
              borderLeft: `3px solid ${msg.role === 'user' ? '#4ec9b0' : '#007acc'}`,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
            }}
          >
            {msg.content}
          </div>
        ))}

        {isThinking && (
          <div style={{
            fontSize: 12,
            padding: '8px 10px',
            background: '#2d2d2d',
            color: 'var(--text-muted)',
            fontStyle: 'italic',
            borderRadius: 6,
            alignSelf: 'flex-start',
          }}>
            Pytho is thinking...
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick questions */}
      <div style={{
        padding: '6px 10px',
        borderTop: '1px solid var(--border-color)',
        display: 'flex',
        flexWrap: 'wrap',
        gap: 4,
      }}>
        {QUICK_QUESTIONS.map(q => (
          <button
            key={q}
            onClick={() => onAsk(q)}
            disabled={isThinking}
            style={{
              fontSize: 10,
              padding: '3px 8px',
              background: '#2d2d2d',
              color: 'var(--text-muted)',
              border: '1px solid #444',
              borderRadius: 3,
              cursor: isThinking ? 'not-allowed' : 'pointer',
              fontFamily: 'var(--font-ui)',
            }}
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div style={{
        borderTop: '1px solid var(--border-color)',
        padding: 8,
        display: 'flex',
        gap: 6,
        flexShrink: 0,
      }}>
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={2}
          placeholder="Ask about your code... (Enter to send)"
          disabled={isThinking}
          style={{
            flex: 1,
            background: 'var(--bg-input)',
            border: '1px solid #555',
            borderRadius: 4,
            padding: '6px 8px',
            fontSize: 12,
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-ui)',
            resize: 'none',
          }}
        />
        <button
          onClick={handleSend}
          disabled={isThinking || !input.trim()}
          style={{
            background: isThinking || !input.trim() ? '#444' : 'var(--accent)',
            color: '#fff',
            border: 'none',
            borderRadius: 4,
            padding: '6px 12px',
            fontSize: 12,
            cursor: isThinking || !input.trim() ? 'not-allowed' : 'pointer',
            fontFamily: 'var(--font-ui)',
            whiteSpace: 'nowrap',
            alignSelf: 'flex-end',
          }}
        >
          Ask
        </button>
      </div>
    </div>
  )
}
