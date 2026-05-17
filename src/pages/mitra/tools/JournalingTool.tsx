import { useState, useEffect } from 'react'
import { ArrowLeft, Save, Trash2 } from 'lucide-react'

const PROMPTS = [
  "What's actually going on for you right now?",
  "What are you carrying that you haven't said out loud yet?",
  "What would feel like relief today?",
  "What's one thing you wish someone understood about you right now?",
  "What are you afraid of, if you're honest?",
  "What would you say to a friend in your exact situation?",
]

interface Props { onBack: () => void }

export default function JournalingTool({ onBack }: Props) {
  const [text, setText] = useState('')
  const [saved, setSaved] = useState(false)
  const [promptIdx, setPromptIdx] = useState(0)
  const [wordCount, setWordCount] = useState(0)

  useEffect(() => {
    const saved = localStorage.getItem('mitra-journal')
    if (saved) setText(saved)
  }, [])

  useEffect(() => {
    setWordCount(text.trim() ? text.trim().split(/\s+/).length : 0)
  }, [text])

  const save = () => {
    localStorage.setItem('mitra-journal', text)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const clear = () => {
    if (text && confirm('Clear this entry?')) {
      setText('')
      localStorage.removeItem('mitra-journal')
    }
  }

  const nextPrompt = () => setPromptIdx(i => (i + 1) % PROMPTS.length)

  return (
    <div className="flex flex-col h-full fade-up">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-stone-100">
        <button onClick={onBack} className="p-1.5 rounded-xl text-gray-400 active:bg-stone-100">
          <ArrowLeft size={18} />
        </button>
        <div className="flex-1">
          <div className="font-semibold text-gray-800 text-sm">Private Journal</div>
          <div className="text-xs text-gray-400">Only on this device. {wordCount} words.</div>
        </div>
        <button onClick={clear} className="p-1.5 rounded-xl text-gray-400 active:bg-stone-100">
          <Trash2 size={16} />
        </button>
        <button
          onClick={save}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
            saved ? 'bg-green-100 text-green-700' : 'bg-stone-800 text-white active:bg-stone-700'
          }`}
        >
          <Save size={13} /> {saved ? 'Saved' : 'Save'}
        </button>
      </div>

      {/* Prompt */}
      <div className="px-4 py-3 bg-amber-50 border-b border-amber-100">
        <button
          onClick={nextPrompt}
          className="w-full text-left"
        >
          <p className="text-amber-800 text-sm font-medium leading-relaxed">💭 {PROMPTS[promptIdx]}</p>
          <p className="text-amber-600/60 text-xs mt-0.5">Tap for a different prompt</p>
        </button>
      </div>

      <div className="flex-1 px-4 py-3">
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Start writing. No one is reading this but you."
          className="w-full h-full bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none resize-none leading-relaxed"
          autoFocus
        />
      </div>
    </div>
  )
}
