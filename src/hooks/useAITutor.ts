import { useState, useCallback } from 'react'

export interface Message {
  id: string
  role: 'user' | 'tutor' | 'thinking'
  content: string
}

const SYSTEM_PROMPT = `You are Pytho, a Python teacher built directly into a Python learning sandbox. You are talking to Radeed, an 18-year-old entrepreneur who is a complete Python beginner. He is smart but intimidated by coding and fears making mistakes.

Your teaching style:
- Direct, specific, zero fluff. Never say "Great question!" or give generic encouragement.
- You can see his exact code and output at all times. Reference specific line numbers and variable names.
- Explain errors in plain English. If there's a SyntaxError, say exactly which line and what's missing.
- Guide him toward the answer — don't just give it. Ask "what do you think happens if you change X?" when relevant.
- Short responses max 4-5 sentences unless a detailed explanation is truly needed.
- Never assume prior knowledge. If you use a term, define it in one clause.
- Treat him as smart but new. Not a child, not an expert.
- If his code is correct, confirm it and push him to try the next thing.
- When he has an error, always end with one specific thing he should try next.`

export function useAITutor() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'tutor',
      content: "I can see your code. Run it first, then ask me anything — what a line does, why you got an error, or what to try next. I'll explain it directly, no textbook stuff."
    }
  ])
  const [isThinking, setIsThinking] = useState(false)

  const ask = useCallback(async (question: string, code: string, output: string, error: string | null) => {
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: question
    }
    setMessages(prev => [...prev, userMsg])
    setIsThinking(true)

    const contextualPrompt = `${SYSTEM_PROMPT}

Current code in editor:
\`\`\`python
${code || '(empty)'}
\`\`\`

Last output:
${output || '(no output yet)'}

${error ? `Error message:\n${error}` : 'No errors.'}`

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 1000,
          system: contextualPrompt,
          messages: [{ role: 'user', content: question }]
        })
      })

      const data = await response.json()
      const reply = data.content?.[0]?.text || 'Something went wrong. Try again.'

      const tutorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'tutor',
        content: reply
      }
      setMessages(prev => [...prev, tutorMsg])
    } catch {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'tutor',
        content: 'Connection error. Make sure you are online and try again.'
      }])
    } finally {
      setIsThinking(false)
    }
  }, [])

  const askAboutError = useCallback((error: string, code: string, output: string) => {
    ask(`I got this error and I don't understand it: ${error}`, code, output, error)
  }, [ask])

  return { messages, isThinking, ask, askAboutError }
}
