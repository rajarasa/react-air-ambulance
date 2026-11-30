import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const SEEN_KEY = 'react_preloader_seen'

export default function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return sessionStorage.getItem(SEEN_KEY) !== '1'
  })
  const [pct, setPct] = useState(0)

  useEffect(() => {
    if (!visible) return
    sessionStorage.setItem(SEEN_KEY, '1')

    let current = 0
    const interval = window.setInterval(() => {
      current = Math.min(100, current + Math.floor(Math.random() * 14 + 12))
      setPct(current)
      if (current >= 100) {
        window.clearInterval(interval)
        window.setTimeout(() => setVisible(false), 220)
      }
    }, 95)

    const fallback = window.setTimeout(() => {
      setPct(100)
      setVisible(false)
    }, 1250)

    return () => {
      window.clearInterval(interval)
      window.clearTimeout(fallback)
    }
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.72, ease: [0.77, 0, 0.175, 1] }}
          className="pointer-events-auto fixed inset-0 z-[250] flex flex-col justify-between bg-obsidian px-6 py-8 text-alabaster sm:px-12 sm:py-12"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.28em] text-silver">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-crimson" /> COMMAND ACTIVE
            </span>
            <span>FL410 · HYD BASE</span>
          </div>

          <div className="mx-auto w-full max-w-2xl text-center">
            <div className="font-display text-4xl font-extrabold tracking-[0.18em] text-white sm:text-6xl">
              RE<span className="text-crimson">A</span>CT
            </div>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.34em] text-silver">
              RAPID EMERGENCY AEROCARE TEAM
            </p>
            <div className="mt-8 h-px w-full overflow-hidden bg-white/15">
              <div
                className="h-full bg-crimson transition-all duration-150 ease-out"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.24em] text-silver">
            <span>INITIALIZING FLIGHT DECK</span>
            <span className="text-white">{String(pct).padStart(2, '0')}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
