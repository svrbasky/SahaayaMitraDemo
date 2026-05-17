import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import FlipCard from '../../components/FlipCard'
import { wellnessCards } from '../../data/mitraData'
import BreathingTool from './tools/BreathingTool'
import GroundingTool from './tools/GroundingTool'
import JournalingTool from './tools/JournalingTool'
import EmotionalResetTool from './tools/EmotionalResetTool'
import SleepResetTool from './tools/SleepResetTool'

const toolMap: Record<string, React.FC<{ onBack: () => void }>> = {
  breathing: BreathingTool,
  grounding: GroundingTool,
  journaling: JournalingTool,
  'emotional-reset': EmotionalResetTool,
  'sleep-reset': SleepResetTool,
}

export default function WellnessTools() {
  const [activeTool, setActiveTool] = useState<string | null>(null)

  const ActiveTool = activeTool ? toolMap[activeTool] : null

  if (ActiveTool) {
    return <ActiveTool onBack={() => setActiveTool(null)} />
  }

  return (
    <div className="px-4 py-2 space-y-4 fade-up">
      <div>
        <h2 className="text-lg font-bold text-gray-800">Wellness Tools</h2>
        <p className="text-gray-500 text-sm">Tap a card to flip it. Tap again to open the tool.</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {wellnessCards.map((card) => (
          <div key={card.id} style={{ height: '180px' }}>
            <FlipCard
              height="h-full"
              front={
                <div className={`w-full h-full bg-gradient-to-br ${card.color} rounded-2xl p-4 flex flex-col justify-between`}>
                  <div className="text-3xl">{card.emoji}</div>
                  <div>
                    <div className="font-semibold text-gray-800 text-sm">{card.title}</div>
                    <div className="text-gray-500 text-xs mt-0.5">{card.subtitle}</div>
                  </div>
                </div>
              }
              back={
                <div className={`w-full h-full ${card.backColor} rounded-2xl p-4 flex flex-col justify-between border border-white`}>
                  <p className="text-gray-700 text-xs leading-relaxed">{card.description}</p>
                  <button
                    onClick={(e) => { e.stopPropagation(); setActiveTool(card.tool) }}
                    className="flex items-center gap-1 text-xs font-medium text-gray-600 bg-white/70 rounded-xl px-3 py-2 active:bg-white"
                  >
                    Open tool <ChevronRight size={12} />
                  </button>
                </div>
              }
            />
          </div>
        ))}
      </div>

      <p className="text-center text-xs text-gray-400 pb-2">
        Tap any card to reveal it, then open the tool.
      </p>
    </div>
  )
}
