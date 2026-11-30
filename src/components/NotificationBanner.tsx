import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useThemeStore } from '../store/useThemeStore'
import { useWindowStore } from '../store/useWindowStore'

export function NotificationBanner() {
  const [visible, setVisible] = useState(false)
  const openWindow = useWindowStore(s => s.openWindow)
  const isDark = useThemeStore(s => s.resolvedTheme) === 'dark'

  useEffect(() => {
    const showTimer = window.setTimeout(() => setVisible(true), 600)
    const hideTimer = window.setTimeout(() => setVisible(false), 8200)
    return () => {
      window.clearTimeout(showTimer)
      window.clearTimeout(hideTimer)
    }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, x: 40, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 40, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          aria-label="Portfolio notification"
          onClick={() => {
            openWindow('safari')
            setVisible(false)
          }}
          className={`group fixed top-14 right-3 sm:right-4 z-[9997] w-[min(350px,calc(100vw-24px))] rounded-2xl border backdrop-blur-2xl shadow-[0_14px_38px_rgba(0,0,0,0.22)] px-4 py-3 cursor-pointer select-none transition-colors ${
            isDark
              ? 'border-white/15 bg-[rgba(40,40,45,0.68)] text-white hover:bg-[rgba(48,48,54,0.78)]'
              : 'border-white/40 bg-[rgba(255,255,255,0.56)] text-slate-950 hover:bg-[rgba(255,255,255,0.68)]'
          }`}
        >
          <button
            type="button"
            onClick={e => {
              e.stopPropagation()
              setVisible(false)
            }}
            aria-label="Dismiss notification"
            className={`absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md ${
              isDark
                ? 'bg-[#2c2c30] border-white/20 text-white/80 hover:text-white'
                : 'bg-white border-black/15 text-slate-600 hover:text-slate-900'
            }`}
          >
            <X size={11} />
          </button>

          <div className="flex items-center justify-end mb-0.5">
            <span className={`text-[11px] font-normal ${isDark ? 'text-white/55' : 'text-slate-800/70'}`}>
              now
            </span>
          </div>

          <p className="text-[13px] font-semibold leading-snug">
            Hey! Welcome to my portfolio
          </p>
          <p className={`text-[12.5px] leading-snug mt-0.5 ${isDark ? 'text-white/80' : 'text-slate-900/85'}`}>
            Explore it like a real Mac device — open Safari, Finder, Terminal, or press ⌘K. It&apos;s not just a webpage.
          </p>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
