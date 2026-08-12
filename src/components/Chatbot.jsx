import { useEffect, useMemo, useRef, useState } from 'react'
import { chatCommands, chatFallback, chatIntents, chatSuggestions } from '../data/chatbot'

function normalize(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function matchIntent(query) {
  const q = normalize(query)
  let best = null
  let bestScore = 0

  for (const intent of chatIntents) {
    let score = 0
    for (const keyword of intent.keywords) {
      if (q.includes(normalize(keyword))) score += 1
    }
    if (score > bestScore) {
      bestScore = score
      best = intent
    }
  }

  return bestScore > 0 ? best.answer : chatFallback
}

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [typing, setTyping] = useState(false)
  const [input, setInput] = useState('')
  const [chipsDismissed, setChipsDismissed] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 0,
      from: 'bot',
      text: "Hey, I'm John! Ask me anything about my skills, experience, projects, education, or how to reach me.",
    },
  ])
  const scrollRef = useRef(null)
  const inputRef = useRef(null)
  const commandsRef = useRef(null)
  const [commandIndex, setCommandIndex] = useState(0)

  const filteredCommands = useMemo(() => {
    if (!input.startsWith('/')) return chatCommands
    const query = input.slice(1).trim().toLowerCase()
    if (!query) return chatCommands
    return chatCommands.filter(
      (c) => c.keyword.toLowerCase().includes(query) || c.label.toLowerCase().includes(query)
    )
  }, [input])

  useEffect(() => {
    setCommandIndex(0)
  }, [filteredCommands])

  useEffect(() => {
    const buttons = commandsRef.current?.querySelectorAll('button')
    buttons?.[commandIndex]?.scrollIntoView({ block: 'nearest' })
  }, [commandIndex])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const raf = requestAnimationFrame(() => {
      el.scrollTop = el.scrollHeight
    })
    return () => cancelAnimationFrame(raf)
  }, [messages, typing, open])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 250)
  }, [open])

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open])

  const send = (raw) => {
    const text = raw.trim()
    if (!text) return
    const userMsg = { id: Date.now(), from: 'user', text }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setChipsDismissed(true)
    setTyping(true)
    const reply = matchIntent(text)
    const delay = 500 + Math.min(reply.length * 4, 1200)
    setTimeout(() => {
      setMessages((prev) => [...prev, { id: Date.now() + 1, from: 'bot', text: reply }])
      setTyping(false)
    }, delay)
  }

  const onSubmit = (e) => {
    e.preventDefault()
    send(input)
  }

  const handleKeyDown = (e) => {
    const isCommand = input.startsWith('/')
    if (isCommand && filteredCommands.length > 0) {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setCommandIndex((i) => (i + 1) % filteredCommands.length)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setCommandIndex((i) => (i - 1 + filteredCommands.length) % filteredCommands.length)
      } else if (e.key === 'Tab' || e.key === 'Enter') {
        e.preventDefault()
        send(filteredCommands[commandIndex].prompt)
      }
    }
  }

  return (
    <>
      <button
        type="button"
        className={`chat-toggle${open ? ' chat-toggle-open' : ''}`}
        aria-label="Toggle resume chatbot"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? (
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              fill="currentColor"
              d="M18.3 5.7 12 12l-6.3-6.3-1.4 1.4L10.6 13.4 4.3 19.7l1.4 1.4 6.3-6.3 6.3 6.3 1.4-1.4-6.3-6.3 6.3-6.3z"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 3C6.5 3 2 6.6 2 11c0 2.5 1.4 4.8 3.6 6.3-.1.7-.5 1.8-1.4 2.7 1.6-.2 3-.9 4.1-1.8 1.2.3 2.4.4 3.7.4 5.5 0 10-3.6 10-8S17.5 3 12 3zm4 11.5H8v-2h8v2zm0-4H8v-2h8v2z"
            />
          </svg>
        )}
      </button>

      {open && (
        <div className="chat-panel" role="dialog" aria-label="Resume chatbot">
          <div className="chat-header">
            <div className="chat-title">
              <span className="chat-status-dot" aria-hidden="true" />
              <div>
              <strong>John Matthew F. Garcia</strong>
              <span>Open to freelance & opportunities</span>
              </div>
            </div>
            <button
              type="button"
              className="chat-close"
              aria-label="Close chatbot"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </div>

          <div className="chat-body" ref={scrollRef} data-lenis-prevent>
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-msg chat-msg-${msg.from}`}>
                <p>{msg.text}</p>
              </div>
            ))}
            {typing && (
              <div className="chat-msg chat-msg-bot chat-typing" aria-label="Typing">
                <span />
                <span />
                <span />
              </div>
            )}
          </div>

          {!chipsDismissed && (
            <div className="chat-suggestions">
              {chatSuggestions.map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => send(s)}
                  disabled={typing}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {input.startsWith('/') && (
            <div className="chat-commands" ref={commandsRef} data-lenis-prevent role="listbox" aria-label="Quick prompts">
              {filteredCommands.length > 0 ? (
                filteredCommands.map((c, i) => (
                  <button
                    type="button"
                    key={c.keyword}
                    role="option"
                    aria-selected={i === commandIndex}
                    className={i === commandIndex ? 'chat-command-active' : ''}
                    onMouseEnter={() => setCommandIndex(i)}
                    onClick={() => send(c.prompt)}
                  >
                    <span className="chat-command-keyword">/{c.keyword}</span>
                    <span className="chat-command-label">{c.label}</span>
                  </button>
                ))
              ) : (
                <p className="chat-commands-empty">No quick prompts match “{input.slice(1)}”</p>
              )}
            </div>
          )}

          <form className="chat-input" onSubmit={onSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              placeholder="Ask me anything… type / for quick prompts"
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              aria-label="Ask John a question"
            />
            <button type="submit" aria-label="Send message" disabled={!input.trim() || typing}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M2 21 23 12 2 3v7l15 2-15 2v7z"
                />
              </svg>
            </button>
          </form>
        </div>
      )}
    </>
  )
}
