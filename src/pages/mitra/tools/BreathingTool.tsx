import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'

const PHASES = [
  { label: 'Breathe in', duration: 4, color: '#93c5fd' },
  { label: 'Hold', duration: 4, color: '#a5b4fc' },
  { label: 'Breathe out', duration: 6, color: '#6ee7b7' },
]

interface Props { onBack: () => void }

export default function BreathingTool({ onBack }: Props) {
  const [running, setRunning] = useState(false)
  const [phase, setPhase] = useState(0)
  const [count, setCount] = useState(PHASES[0].duration)
  const [cycles, setCycles] = useState(0)

  useEffect(() => {
    if (!running) return
    if (count <= 0) {
      const next = (phase + 1) % PHASES.length
      setPhase(next)
      setCount(PHASES[next].duration)
      if (next === 0) setCycles(c => c + 1)
      return
    }
    const t = setTimeout(() => setCount(c => c - 1), 1000)
    return () => clearTimeout(t)
  }, [running, count, phase])

  const toggle = () => {
    if (!running) {
      setPhase(0)
      setCount(PHASES[0].duration)
    }
    setRunning(r => !r)
  }

  const currentPhase = PHASES[phase]

  return (
    <div className="flex flex-col h-full fade-up">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-stone-100">
        <button onClick={onBack} className="p-1.5 rounded-xl text-gray-400 active:bg-stone-100">
          <ArrowLeft size={18} />
        </button>
        <div>
          <div className="font-semibold text-gray-800 text-sm">4-4-6 Breathing</div>
          <div className="text-xs text-gray-400">Box breathing for calm</div>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 gap-8">
        <div className="text-center">
          <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
            Breathe in for 4, hold for 4, out for 6. This activates your body's rest response.
          </p>
        </div>

        <div className="relative flex items-center justify-center">
          <motion.div
            className="w-40 h-40 rounded-full flex items-center justify-center"
            style={{ backgroundColor: currentPhase.color + '40', border: `2px solid ${currentPhase.color}` }}
            animate={running ? {
              scale: phase === 0 ? [1, 1.25] : phase === 1 ? 1.25 : [1.25, 1],
            } : { scale: 1 }}
            transition={{
              duration: currentPhase.duration,
              ease: phase === 2 ? 'easeIn' : 'easeOut',
            }}
          >
            <div className="text-center">
              <div className="text-4xl font-light text-gray-700">{running ? count : '·'}</div>
              <div className="text-sm text-gray-500 mt-1">{running ? currentPhase.label : 'Ready'}</div>
            </div>
          </motion.div>
        </div>

        {cycles > 0 && (
          <div className="text-sm text-gray-400">
            {cycles} cycle{cycles !== 1 ? 's' : ''} complete
          </div>
        )}

        <button
          onClick={toggle}
          className={`px-8 py-3 rounded-2xl font-medium text-sm transition-all active:scale-95 ${
            running
              ? 'bg-stone-200 text-stone-700'
              : 'bg-stone-800 text-white'
          }`}
        >
          {running ? 'Pause' : 'Start'}
        </button>

        <p className="text-xs text-gray-400 text-center max-w-xs">
          Try 3–5 cycles. Most people feel calmer within 2 minutes.
        </p>
      </div>
    </div>
  )
}
