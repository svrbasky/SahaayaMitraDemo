import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, Heart, Smartphone, MapPin, ArrowLeft, Phone } from 'lucide-react'
import TalkToMitra from './mitra/TalkToMitra'
import WellnessTools from './mitra/WellnessTools'
import RelationshipRecovery from './mitra/RelationshipRecovery'
import DigitalBalance from './mitra/DigitalBalance'
import CampusSurvival from './mitra/CampusSurvival'
import SOSCard from '../components/SOSCard'

// 5 tabs → SOS is tab 3 (index 2, center)
const TABS = [
  { id: 'talk', label: 'Mitra', icon: MessageCircle },
  { id: 'wellness', label: 'Wellness', icon: Heart },
  { id: 'sos', label: 'SOS', icon: Phone, isSOS: true },
  { id: 'digital', label: 'Digital', icon: Smartphone },
  { id: 'campus', label: 'Campus', icon: MapPin },
]

const PAGE_MAP: Record<string, React.FC> = {
  talk: TalkToMitra,
  wellness: WellnessTools,
  digital: DigitalBalance,
  campus: CampusSurvival,
}

interface Props {
  onBack: () => void
}

export default function MitraApp({ onBack }: Props) {
  const [tab, setTab] = useState('talk')
  const [showRelationship, setShowRelationship] = useState(false)

  const ActivePage = PAGE_MAP[tab]

  return (
    <div className="flex flex-col h-screen max-h-screen bg-[#faf9f7]">
      {/* Top Bar */}
      <div className="flex items-center gap-3 px-4 py-3 bg-white border-b border-stone-100 shrink-0">
        <button
          onClick={onBack}
          className="p-1.5 rounded-xl text-gray-400 active:bg-stone-100"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-200 to-teal-300 flex items-center justify-center text-sm">
            🌱
          </div>
          <span className="font-bold text-gray-800">Mitra</span>
        </div>
        <div className="ml-auto">
          <span className="text-xs text-gray-400 bg-stone-100 px-2 py-1 rounded-full">Safe space</span>
        </div>
      </div>

      {/* Relationship Recovery pill (floats under header) */}
      {tab !== 'sos' && (
        <button
          onClick={() => setShowRelationship(true)}
          className="mx-4 mt-3 shrink-0 bg-rose-50 border border-rose-100 rounded-2xl px-4 py-2.5 flex items-center justify-between active:bg-rose-100"
        >
          <div className="flex items-center gap-2">
            <span className="text-lg">💔</span>
            <div className="text-left">
              <div className="text-sm font-medium text-gray-800">Relationship Recovery</div>
              <div className="text-xs text-gray-500">Heartbreak, loneliness, overwhelm</div>
            </div>
          </div>
          <div className="text-rose-400 text-xs font-medium">Explore →</div>
        </button>
      )}

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto min-h-0 mt-3">
        <AnimatePresence mode="wait">
          {tab === 'sos' ? (
            <motion.div
              key="sos"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="px-4 pb-4"
            >
              <SOSCard />
            </motion.div>
          ) : showRelationship ? (
            <motion.div
              key="relationship"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="h-full"
            >
              <div className="px-4 py-2">
                <button
                  onClick={() => setShowRelationship(false)}
                  className="flex items-center gap-1.5 text-gray-500 text-sm mb-3 active:text-gray-800"
                >
                  <ArrowLeft size={15} /> Back
                </button>
              </div>
              <RelationshipRecovery />
            </motion.div>
          ) : (
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              {ActivePage && <ActivePage />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Nav — 5 tabs, SOS center */}
      <div className="shrink-0 bg-white border-t border-stone-100 px-1 pb-safe">
        <div className="flex">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => { setTab(t.id); setShowRelationship(false) }}
              className={`flex-1 flex flex-col items-center py-2.5 gap-0.5 transition-all ${
                tab === t.id ? 'opacity-100' : 'opacity-45'
              }`}
            >
              {t.isSOS ? (
                <div className={`w-11 h-11 rounded-full flex items-center justify-center -mt-5 shadow-lg ${
                  tab === t.id
                    ? 'bg-red-500 sos-pulse'
                    : 'bg-red-400'
                }`}>
                  <t.icon size={18} className="text-white" />
                </div>
              ) : (
                <t.icon
                  size={20}
                  className={tab === t.id ? 'text-stone-800' : 'text-stone-400'}
                />
              )}
              <span className={`text-[10px] font-medium ${
                t.isSOS
                  ? tab === t.id ? 'text-red-500 mt-1.5' : 'text-red-400 mt-1.5'
                  : tab === t.id ? 'text-stone-800' : 'text-stone-400'
              }`}>
                {t.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
