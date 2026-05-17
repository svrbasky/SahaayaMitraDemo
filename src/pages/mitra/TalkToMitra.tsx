import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, RefreshCw } from 'lucide-react'
import { chatResponses } from '../../data/mitraData'

interface Message {
  id: string
  text: string
  from: 'user' | 'mitra'
  time: string
}

const PROMPTS = [
  "I'm feeling overwhelmed today",
  "I don't feel like talking to anyone",
  "Placement season is killing me",
  "I feel lonely even around people",
  "I had a bad breakup and I can't focus",
]

function getTime() {
  return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
}

function getMitraResponse(text: string): string {
  const lower = text.toLowerCase()
  let pool = chatResponses.default
  if (lower.includes('sad') || lower.includes('cry') || lower.includes('hurt')) pool = chatResponses.sad
  else if (lower.includes('anxious') || lower.includes('anxiety') || lower.includes('panic') || lower.includes('scared')) pool = chatResponses.anxious
  else if (lower.includes('lonely') || lower.includes('alone') || lower.includes('isolated')) pool = chatResponses.lonely
  else if (lower.includes('stress') || lower.includes('overwhelm') || lower.includes('pressure') || lower.includes('placement')) pool = chatResponses.stressed
  return pool[Math.floor(Math.random() * pool.length)]
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    text: "Hey. I'm Mitra 🌱\n\nThis is a safe space. Nothing you say here is judged. What's on your mind?",
    from: 'mitra',
    time: getTime(),
  },
]

export default function TalkToMitra() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const send = (text: string) => {
    if (!text.trim()) return
    const userMsg: Message = { id: Date.now().toString(), text, from: 'user', time: getTime() }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      const reply = getMitraResponse(text)
      setTyping(false)
      setMessages(prev => [...prev, { id: Date.now().toString() + 'r', text: reply, from: 'mitra', time: getTime() }])
    }, 1400 + Math.random() * 600)
  }

  const reset = () => {
    setMessages(INITIAL_MESSAGES)
    setInput('')
    setTyping(false)
  }

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-stone-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-200 to-teal-300 flex items-center justify-center text-lg">
            🌱
          </div>
          <div>
            <div className="font-semibold text-gray-800 text-sm">Mitra</div>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
              <span className="text-xs text-gray-400">Always here</span>
            </div>
          </div>
        </div>
        <button
          onClick={reset}
          className="p-2 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-gray-100 active:bg-gray-200"
        >
          <RefreshCw size={16} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-0">
        <AnimatePresence initial={false}>
          {messages.map(msg => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.from === 'mitra' && (
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-green-200 to-teal-300 flex items-center justify-center text-sm mr-2 mt-1 shrink-0">
                  🌱
                </div>
              )}
              <div className="max-w-[78%]">
                <div
                  className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                    msg.from === 'user'
                      ? 'bg-stone-800 text-white rounded-br-sm'
                      : 'bg-white border border-stone-100 text-gray-800 rounded-bl-sm shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>
                <div className={`text-xs text-gray-400 mt-1 ${msg.from === 'user' ? 'text-right' : 'text-left'}`}>
                  {msg.time}
                </div>
              </div>
            </motion.div>
          ))}

          {typing && (
            <motion.div
              key="typing"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex justify-start"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-green-200 to-teal-300 flex items-center justify-center text-sm mr-2 mt-1 shrink-0">
                🌱
              </div>
              <div className="bg-white border border-stone-100 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
                <div className="flex gap-1 items-center h-4">
                  {[0, 1, 2].map(i => (
                    <motion.div
                      key={i}
                      className="w-1.5 h-1.5 bg-gray-400 rounded-full"
                      animate={{ y: [0, -4, 0] }}
                      transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>

      {/* Quick Prompts */}
      {messages.length === 1 && (
        <div className="px-4 pb-2">
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {PROMPTS.map(p => (
              <button
                key={p}
                onClick={() => send(p)}
                className="shrink-0 bg-stone-100 text-stone-600 text-xs px-3 py-2 rounded-xl whitespace-nowrap active:bg-stone-200"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="px-4 py-3 border-t border-stone-100">
        <div className="flex gap-2 items-center bg-stone-100 rounded-2xl px-4 py-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send(input)}
            placeholder="What's on your mind..."
            className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none"
          />
          <button
            onClick={() => send(input)}
            disabled={!input.trim()}
            className="w-8 h-8 bg-stone-800 disabled:bg-stone-300 rounded-xl flex items-center justify-center shrink-0 active:bg-stone-700"
          >
            <Send size={14} className="text-white" />
          </button>
        </div>
        <p className="text-center text-xs text-gray-400 mt-2">
          This is a demo simulation. Not a substitute for professional support.
        </p>
      </div>
    </div>
  )
}
