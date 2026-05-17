import { motion } from 'framer-motion'
import { Phone, MessageCircle, Heart } from 'lucide-react'

interface SOSCardProps {
  compact?: boolean
}

export default function SOSCard({ compact = false }: SOSCardProps) {
  if (compact) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="sos-pulse rounded-2xl bg-gradient-to-br from-red-50 to-rose-100 border border-red-200 p-4 text-center"
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <Heart size={16} className="text-red-500" fill="currentColor" />
          <span className="font-semibold text-red-700 text-sm">Need help right now?</span>
        </div>
        <div className="flex gap-2 justify-center">
          <a
            href="tel:9152987821"
            className="flex items-center gap-1 bg-red-500 text-white px-3 py-1.5 rounded-xl text-xs font-medium active:bg-red-600"
            onClick={e => e.stopPropagation()}
          >
            <Phone size={12} /> iCall
          </a>
          <a
            href="tel:18602662345"
            className="flex items-center gap-1 bg-white text-red-600 border border-red-200 px-3 py-1.5 rounded-xl text-xs font-medium active:bg-red-50"
            onClick={e => e.stopPropagation()}
          >
            <Phone size={12} /> Vandrevala
          </a>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      className="sos-pulse rounded-3xl bg-gradient-to-br from-red-50 via-rose-50 to-orange-50 border border-red-200 p-6 text-center shadow-sm"
    >
      <div className="flex items-center justify-center gap-2 mb-1">
        <Heart size={20} className="text-red-500" fill="currentColor" />
        <span className="text-red-700 font-bold text-lg">You are not alone</span>
      </div>
      <p className="text-red-600/70 text-sm mb-5">
        If you're in crisis or feeling unsafe, reach out now. These are free and confidential.
      </p>

      <div className="space-y-3">
        <a
          href="tel:9152987821"
          className="flex items-center justify-between w-full bg-white rounded-2xl px-4 py-3 shadow-sm border border-red-100 active:bg-red-50"
        >
          <div className="text-left">
            <div className="font-semibold text-gray-800 text-sm">iCall (TISS)</div>
            <div className="text-gray-500 text-xs">Free, confidential counseling</div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-red-600 font-mono text-sm font-medium">9152987821</span>
            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
              <Phone size={14} className="text-white" />
            </div>
          </div>
        </a>

        <a
          href="tel:18602662345"
          className="flex items-center justify-between w-full bg-white rounded-2xl px-4 py-3 shadow-sm border border-red-100 active:bg-red-50"
        >
          <div className="text-left">
            <div className="font-semibold text-gray-800 text-sm">Vandrevala Foundation</div>
            <div className="text-gray-500 text-xs">24/7 mental health support</div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-red-600 font-mono text-sm font-medium">1860-2662-345</span>
            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
              <Phone size={14} className="text-white" />
            </div>
          </div>
        </a>

        <a
          href="sms:741741"
          className="flex items-center justify-between w-full bg-white rounded-2xl px-4 py-3 shadow-sm border border-red-100 active:bg-red-50"
        >
          <div className="text-left">
            <div className="font-semibold text-gray-800 text-sm">iCall WhatsApp</div>
            <div className="text-gray-500 text-xs">Text if you can't speak</div>
          </div>
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
            <MessageCircle size={14} className="text-white" />
          </div>
        </a>
      </div>

      <p className="text-red-400 text-xs mt-4 leading-relaxed">
        Reaching out is the bravest thing you can do.
      </p>
    </motion.div>
  )
}
