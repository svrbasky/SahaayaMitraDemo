import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Landing from './pages/Landing'
import MitraApp from './pages/MitraApp'
import SahaayaApp from './pages/SahaayaApp'

type View = 'landing' | 'mitra' | 'sahaaya'

export default function App() {
  const [view, setView] = useState<View>('landing')

  return (
    <div className="w-full max-w-md mx-auto bg-[#faf9f7]">
      <AnimatePresence mode="wait">
        {view === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
          >
            <Landing onChoose={setView} />
          </motion.div>
        )}

        {view === 'mitra' && (
          <motion.div
            key="mitra"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            style={{ position: 'fixed', inset: 0, maxWidth: '448px', margin: '0 auto' }}
          >
            <MitraApp onBack={() => setView('landing')} />
          </motion.div>
        )}

        {view === 'sahaaya' && (
          <motion.div
            key="sahaaya"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            style={{ position: 'fixed', inset: 0, maxWidth: '448px', margin: '0 auto' }}
          >
            <SahaayaApp onBack={() => setView('landing')} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
