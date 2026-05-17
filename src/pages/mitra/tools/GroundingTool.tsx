import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Check } from 'lucide-react'

const STEPS = [
  { num: 5, label: 'things you can SEE', emoji: '👁️', color: 'from-sky-50 to-blue-50', hint: 'Look around slowly. Name 5 things you actually see right now.' },
  { num: 4, label: 'things you can TOUCH', emoji: '🤚', color: 'from-emerald-50 to-teal-50', hint: 'Notice textures. Your clothes, the floor, whatever is near you.' },
  { num: 3, label: 'things you can HEAR', emoji: '👂', color: 'from-violet-50 to-purple-50', hint: 'Close your eyes. What sounds are there? Even small ones.' },
  { num: 2, label: 'things you can SMELL', emoji: '👃', color: 'from-amber-50 to-yellow-50', hint: 'Even faint smells count. Your clothes, the air, coffee.' },
  { num: 1, label: 'thing you can TASTE', emoji: '👅', color: 'from-rose-50 to-pink-50', hint: 'What does your mouth taste like right now?' },
]

interface Props { onBack: () => void }

export default function GroundingTool({ onBack }: Props) {
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const [input, setInput] = useState('')
  const [, setAnswers] = useState<string[][]>([])

  const currentStep = STEPS[step]

  const submitStep = () => {
    const entries = input.split('\n').filter(s => s.trim()).slice(0, currentStep.num)
    setAnswers(prev => [...prev, entries])
    setInput('')
    if (step < STEPS.length - 1) {
      setStep(s => s + 1)
    } else {
      setDone(true)
    }
  }

  if (done) {
    return (
      <div className="flex flex-col h-full fade-up">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-stone-100">
          <button onClick={onBack} className="p-1.5 rounded-xl text-gray-400 active:bg-stone-100">
            <ArrowLeft size={18} />
          </button>
          <div className="font-semibold text-gray-800 text-sm">Grounding — Done</div>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-6 gap-6">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-3xl">🌿</div>
          <div className="text-center">
            <h3 className="font-bold text-gray-800 text-lg">You're grounded.</h3>
            <p className="text-gray-500 text-sm mt-1 leading-relaxed">
              You just moved your mind from anxiety to your senses. That's real. That works.
            </p>
          </div>
          <button
            onClick={() => { setStep(0); setDone(false); setAnswers([]); setInput('') }}
            className="bg-stone-800 text-white px-6 py-3 rounded-2xl text-sm font-medium active:bg-stone-700"
          >
            Do it again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full fade-up">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-stone-100">
        <button onClick={onBack} className="p-1.5 rounded-xl text-gray-400 active:bg-stone-100">
          <ArrowLeft size={18} />
        </button>
        <div>
          <div className="font-semibold text-gray-800 text-sm">5-4-3-2-1 Grounding</div>
          <div className="text-xs text-gray-400">Step {step + 1} of 5</div>
        </div>
      </div>

      <div className="flex-1 px-5 py-6 flex flex-col gap-4">
        {/* Progress dots */}
        <div className="flex gap-1.5 justify-center">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all ${i <= step ? 'bg-stone-700 w-6' : 'bg-stone-200 w-2'}`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className={`bg-gradient-to-br ${currentStep.color} rounded-2xl p-5`}
          >
            <div className="text-4xl mb-2">{currentStep.emoji}</div>
            <div className="text-2xl font-bold text-gray-800">{currentStep.num}</div>
            <div className="text-gray-600 font-medium">{currentStep.label}</div>
            <p className="text-gray-500 text-sm mt-2 leading-relaxed">{currentStep.hint}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex-1">
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder={`Name ${currentStep.num} things, one per line...`}
            className="w-full h-full min-h-24 bg-stone-50 border border-stone-200 rounded-2xl px-4 py-3 text-sm text-gray-700 placeholder-gray-400 outline-none resize-none focus:border-stone-400"
          />
        </div>

        <button
          onClick={submitStep}
          className="w-full bg-stone-800 text-white py-3 rounded-2xl text-sm font-medium active:bg-stone-700 flex items-center justify-center gap-2"
        >
          <Check size={16} /> Done — Next step
        </button>
      </div>
    </div>
  )
}
