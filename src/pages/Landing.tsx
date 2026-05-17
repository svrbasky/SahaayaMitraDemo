import { motion } from 'framer-motion'

interface Props {
  onChoose: (path: 'mitra' | 'sahaaya') => void
}

export default function Landing({ onChoose }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 to-white flex flex-col">
      {/* Header */}
      <div className="px-5 pt-10 pb-2 text-center">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 bg-white border border-stone-200 rounded-full px-4 py-1.5 mb-6 shadow-sm">
            <span className="text-xs text-stone-500 font-medium">SahayaMitra · Campus Support Platform</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-3xl font-bold text-gray-900 leading-tight mb-2"
        >
          You don't have to<br />figure it out alone.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto"
        >
          A calm support ecosystem built for students and the people who care about them.
        </motion.p>
      </div>

      {/* Visual divider */}
      <div className="flex-1 flex flex-col justify-center px-5 py-8 gap-4 max-w-sm mx-auto w-full">
        {/* MITRA Card */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.35, duration: 0.45 }}
          onClick={() => onChoose('mitra')}
          className="w-full bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 border border-emerald-200/60 rounded-3xl p-6 text-left shadow-sm active:scale-[0.98] transition-transform"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="text-4xl">🌱</div>
            <div className="bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full">
              For students
            </div>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-1">I need support</h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            Feeling overwhelmed, lonely, or just off? Mitra listens without judgment.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {['Chat with Mitra', 'Wellness tools', 'Campus guide', 'Breathe'].map(tag => (
              <span key={tag} className="text-xs bg-white/70 text-emerald-700 border border-emerald-100 px-2.5 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 text-emerald-700 font-medium text-sm">
            Enter Mitra <span>→</span>
          </div>
        </motion.button>

        {/* Divider */}
        <div className="flex items-center gap-3 px-2">
          <div className="flex-1 h-px bg-stone-200" />
          <span className="text-xs text-stone-400 font-medium">or</span>
          <div className="flex-1 h-px bg-stone-200" />
        </div>

        {/* SAHAAYA Card */}
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.45, duration: 0.45 }}
          onClick={() => onChoose('sahaaya')}
          className="w-full bg-gradient-to-br from-blue-50 via-indigo-50 to-violet-50 border border-blue-200/60 rounded-3xl p-6 text-left shadow-sm active:scale-[0.98] transition-transform"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="text-4xl">🤝</div>
            <div className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
              For supporters
            </div>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-1">I want to support</h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            Alumni, faculty, or volunteers — learn to show up for someone who needs you.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {['Gatekeeper training', 'Active listening', 'Mentorship', 'Warning signs'].map(tag => (
              <span key={tag} className="text-xs bg-white/70 text-blue-700 border border-blue-100 px-2.5 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 text-blue-700 font-medium text-sm">
            Enter Sahaaya <span>→</span>
          </div>
        </motion.button>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="px-5 pb-8 text-center"
      >
        <p className="text-xs text-stone-400 leading-relaxed">
          This is a concept demo. Not a substitute for professional mental health care.
        </p>
        <div className="mt-3 flex items-center justify-center gap-3">
          <span className="text-xs text-stone-400">Built by</span>
          <span className="text-xs font-semibold text-stone-600">Samayamantri Technologies</span>
        </div>
      </motion.div>
    </div>
  )
}
