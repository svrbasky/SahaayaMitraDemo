import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ChevronRight } from 'lucide-react'

const STEPS = [
  {
    title: 'Name it',
    instruction: 'What are you feeling right now?',
    hint: 'You don\'t need to be precise. Heavy, empty, tangled, numb — all valid.',
    emoji: '🏷️',
    color: 'from-rose-50 to-pink-50',
  },
  {
    title: 'Allow it',
    instruction: 'You don\'t have to fix this right now.',
    hint: 'Say it quietly: "I\'m feeling this, and it\'s okay. I don\'t have to solve it today."',
    emoji: '🌊',
    color: 'from-blue-50 to-indigo-50',
  },
  {
    title: 'Locate it',
    instruction: 'Where do you feel it in your body?',
    hint: 'Chest tight? Shoulders heavy? Stomach nervous? Just notice.',
    emoji: '🫀',
    color: 'from-violet-50 to-purple-50',
  },
  {
    title: 'Release it',
    instruction: 'One long, slow exhale.',
    hint: 'Breathe in gently. Hold 2 seconds. Breathe out slowly — longer than the in-breath.',
    emoji: '🌬️',
    color: 'from-teal-50 to-cyan-50',
  },
  {
    title: 'One small thing',
    instruction: 'What\'s one tiny thing that could help right now?',
    hint: 'Water. Walk. Music. Calling someone. Even lying down. Something small.',
    emoji: '🌱',
    color: 'from-emerald-50 to-green-50',
  },
]

interface Props { onBack: () => void }

export default function EmotionalResetTool({ onBack }: Props) {
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)

  const advance = () => {
    if (step < STEPS.length - 1) setStep(s => s + 1)
    else setDone(true)
  }

  if (done) {
    return (
      <div className="flex flex-col h-full fade-up">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-stone-100">
          <button onClick={onBack} className="p-1.5 rounded-xl text-gray-400 active:bg-stone-100">
            <ArrowLeft size={18} />
          </button>
          <div className="font-semibold text-gray-800 text-sm">Emotional Reset</div>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-6 gap-6 text-center">
          <div className="text-5xl">🌅</div>
          <div>
            <h3 className="font-bold text-gray-800 text-xl">That took courage.</h3>
            <p className="text-gray-500 text-sm mt-2 leading-relaxed max-w-xs">
              Sitting with hard feelings instead of running from them is genuinely hard. You just did that.
            </p>
          </div>
          <button
            onClick={() => { setStep(0); setDone(false) }}
            className="bg-stone-800 text-white px-6 py-3 rounded-2xl text-sm font-medium active:bg-stone-700"
          >
            Go again
          </button>
        </div>
      </div>
    )
  }

  const current = STEPS[step]

  return (
    <div className="flex flex-col h-full fade-up">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-stone-100">
        <button onClick={onBack} className="p-1.5 rounded-xl text-gray-400 active:bg-stone-100">
          <ArrowLeft size={18} />
        </button>
        <div>
          <div className="font-semibold text-gray-800 text-sm">Emotional Reset</div>
          <div className="text-xs text-gray-400">{step + 1} of {STEPS.length}</div>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center px-5 gap-6">
        <div className="flex gap-1 justify-center">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-1 rounded-full transition-all ${i <= step ? 'bg-orange-400 w-8' : 'bg-stone-200 w-3'}`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`bg-gradient-to-br ${current.color} rounded-3xl p-6 text-center`}
          >
            <div className="text-5xl mb-4">{current.emoji}</div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
              Step {step + 1}: {current.title}
            </div>
            <h3 className="font-bold text-gray-800 text-lg mb-3">{current.instruction}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{current.hint}</p>
          </motion.div>
        </AnimatePresence>

        <button
          onClick={advance}
          className="w-full bg-stone-800 text-white py-3.5 rounded-2xl text-sm font-medium active:bg-stone-700 flex items-center justify-center gap-2"
        >
          {step < STEPS.length - 1 ? 'Continue' : 'Complete reset'}
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}
