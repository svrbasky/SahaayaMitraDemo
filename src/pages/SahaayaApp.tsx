import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react'
import { sahaayaCards } from '../data/sahaayaData'
import SOSCard from '../components/SOSCard'

interface Props {
  onBack: () => void
}

// 7 cards total (6 content + SOS) → SOS is 4th (center-ish)
// We'll render SOS card between index 2 and 3
export default function SahaayaApp({ onBack }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null)

  const firstHalf = sahaayaCards.slice(0, 3)
  const secondHalf = sahaayaCards.slice(3)

  return (
    <div className="flex flex-col h-screen max-h-screen bg-[#f8f7f5]">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-white border-b border-stone-100 shrink-0">
        <button onClick={onBack} className="p-1.5 rounded-xl text-gray-400 active:bg-stone-100">
          <ArrowLeft size={18} />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-200 to-indigo-300 flex items-center justify-center text-sm">
            🤝
          </div>
          <span className="font-bold text-gray-800">Sahaaya</span>
        </div>
        <div className="ml-auto">
          <span className="text-xs text-gray-400 bg-stone-100 px-2 py-1 rounded-full">For supporters</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="px-4 py-4 space-y-3">
          {/* Intro */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-4">
            <h2 className="font-bold text-gray-800 text-base">Supporting someone?</h2>
            <p className="text-gray-600 text-sm mt-1 leading-relaxed">
              You don't need to be a therapist to make a difference. You just need to show up.
            </p>
          </div>

          {/* First 3 cards */}
          {firstHalf.map((card) => (
            <SahaayaCard
              key={card.id}
              card={card}
              expanded={expanded === card.id}
              onToggle={() => setExpanded(expanded === card.id ? null : card.id)}
            />
          ))}

          {/* SOS — Center position (4th of 7) */}
          <div className="py-1">
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3 text-center">
              Crisis Resources
            </div>
            <SOSCard />
          </div>

          {/* Last 3 cards */}
          {secondHalf.map((card) => (
            <SahaayaCard
              key={card.id}
              card={card}
              expanded={expanded === card.id}
              onToggle={() => setExpanded(expanded === card.id ? null : card.id)}
            />
          ))}

          <div className="bg-stone-100 rounded-2xl p-4 text-center">
            <p className="text-gray-500 text-sm">
              "Being kind to someone who is struggling is the most powerful thing you can do."
            </p>
          </div>

          <div className="h-6" />
        </div>
      </div>
    </div>
  )
}

interface CardProps {
  card: typeof import('../data/sahaayaData').sahaayaCards[0]
  expanded: boolean
  onToggle: () => void
}

function SahaayaCard({ card, expanded, onToggle }: CardProps) {
  return (
    <motion.div
      className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden"
      layout
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-3 p-4 text-left active:bg-stone-50"
      >
        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center text-2xl shrink-0`}>
          {card.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-gray-800 text-sm">{card.title}</div>
          <div className="text-gray-500 text-xs mt-0.5">{card.subtitle}</div>
        </div>
        <div className="text-gray-400 shrink-0">
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-3">
              <div className={`bg-gradient-to-br ${card.color} rounded-xl p-3`}>
                <p className="text-gray-700 text-sm leading-relaxed italic">{card.description}</p>
              </div>

              <div className="space-y-2">
                {card.points.map((point, i) => (
                  <div key={i} className="flex gap-2 items-start">
                    <div className="w-5 h-5 rounded-full bg-stone-100 flex items-center justify-center text-xs text-stone-600 shrink-0 mt-0.5 font-medium">
                      {i + 1}
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">{point}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-1.5 bg-stone-50 rounded-xl px-3 py-2">
                <ExternalLink size={12} className="text-stone-400 shrink-0" />
                <span className="text-xs text-stone-500">Further reading: {card.reading}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
