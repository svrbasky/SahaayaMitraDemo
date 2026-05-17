import { ArrowLeft } from 'lucide-react'

const TIPS = [
  {
    time: 'Right now',
    emoji: '📴',
    action: 'Put the phone face-down',
    note: 'Notifications at 2am are never urgent enough to be worth the sleep loss.',
  },
  {
    time: 'Next 5 min',
    emoji: '💡',
    action: 'Dim or turn off bright lights',
    note: 'Blue light suppresses melatonin for 2–3 hours. Your body clock actually listens.',
  },
  {
    time: 'Body check',
    emoji: '🌡️',
    action: 'Are you hot? Cold? Hungry?',
    note: 'Unmet physical needs quietly loop in the background. Sort the obvious ones first.',
  },
  {
    time: 'Mind',
    emoji: '📝',
    action: 'Brain dump to paper',
    note: 'Write down everything looping. The brain stops rehearsing once it trusts it\'s recorded.',
  },
  {
    time: 'Breathe',
    emoji: '🌬️',
    action: '4-4-6 breathing, 3 rounds',
    note: 'Breathe in 4 counts, hold 4, out 6. Activates the parasympathetic system.',
  },
  {
    time: 'Body scan',
    emoji: '🛌',
    action: 'Relax each part from feet up',
    note: 'Consciously release tension from toes, calves, thighs... up to your jaw. (Your jaw is always tense.)',
  },
]

interface Props { onBack: () => void }

export default function SleepResetTool({ onBack }: Props) {
  return (
    <div className="flex flex-col h-full fade-up">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-stone-100">
        <button onClick={onBack} className="p-1.5 rounded-xl text-gray-400 active:bg-stone-100">
          <ArrowLeft size={18} />
        </button>
        <div>
          <div className="font-semibold text-gray-800 text-sm">Sleep Reset</div>
          <div className="text-xs text-gray-400">For the nights your brain won't stop</div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        <div className="bg-indigo-50 rounded-2xl p-4 text-center">
          <div className="text-3xl mb-2">🌙</div>
          <p className="text-indigo-800 text-sm font-medium">
            You don't need to force sleep. You need to stop resisting rest.
          </p>
        </div>

        {TIPS.map((tip, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-4 border border-stone-100 flex gap-3"
          >
            <div className="text-2xl shrink-0">{tip.emoji}</div>
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                  {tip.time}
                </span>
              </div>
              <div className="font-medium text-gray-800 text-sm">{tip.action}</div>
              <div className="text-gray-500 text-xs mt-1 leading-relaxed">{tip.note}</div>
            </div>
          </div>
        ))}

        <div className="bg-purple-50 rounded-2xl p-4 text-center">
          <p className="text-purple-700 text-sm">
            Still can't sleep? That's okay. Rest is still useful even without sleep.
            Close your eyes and let your body be still.
          </p>
        </div>

        <div className="h-4" />
      </div>
    </div>
  )
}
