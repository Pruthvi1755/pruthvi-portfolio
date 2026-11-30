import { useLayoutEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useWindowStore, type AppType } from '../store/useWindowStore'
import { useThemeStore } from '../store/useThemeStore'
import finderDark from '@/assets/finder_dark.png'
import finderLight from '@/assets/finder_light.png'
import safariDark from '@/assets/safari_dark.png'
import safariLight from '@/assets/safari_light.png'
import photosDark from '@/assets/photos_dark.png'
import photosLight from '@/assets/photos_light.png'
import contactDark from '@/assets/contact_dark.png'
import contactLight from '@/assets/contact_light.png'
import terminalDark from '@/assets/terminal_dark.png'
import terminalLight from '@/assets/terminal_light.png'
import trashDark from '@/assets/trash_dark.png'
import trashLight from '@/assets/trash_light.png'

interface DockItem {
  id: AppType | 'trash'
  label: string
  disabled?: boolean
  darkIcon: string
  lightIcon: string
}

const DOCK_ITEMS: DockItem[] = [
  { id: 'safari', label: 'Portfolio (Safari)', darkIcon: safariDark, lightIcon: safariLight },
  { id: 'finder', label: 'Projects (Finder)', darkIcon: finderDark, lightIcon: finderLight },
  { id: 'gallery', label: 'Photos', darkIcon: photosDark, lightIcon: photosLight },
  { id: 'contact', label: 'Contact', darkIcon: contactDark, lightIcon: contactLight },
  { id: 'terminal', label: 'Terminal', darkIcon: terminalDark, lightIcon: terminalLight },
  { id: 'trash', label: 'Trash', disabled: true, darkIcon: trashDark, lightIcon: trashLight },
]

function DockIcon({ item, isOpen }: { item: DockItem; isOpen: boolean }) {
  const { openWindow, setIconPosition } = useWindowStore()
  const theme = useThemeStore(s => s.resolvedTheme)
  const ref = useRef<HTMLButtonElement>(null)

  useLayoutEffect(() => {
    if (ref.current && item.id !== 'trash') {
      const rect = ref.current.getBoundingClientRect()
      setIconPosition(item.id as AppType, {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      })
    }
  }, [setIconPosition, item.id])

  const handleClick = () => {
    if (item.disabled) return
    openWindow(item.id as AppType)
  }

  return (
    <div className="flex flex-col items-center relative group">
      <div
        className={`pointer-events-none absolute -top-11 px-3 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 shadow-xl border backdrop-blur-xl hidden sm:block ${
          theme === 'dark'
            ? 'border-white/15 bg-[#2a2a2e]/95 text-white'
            : 'border-black/10 bg-[#f6f6f9]/95 text-slate-900'
        }`}
      >
        {item.label}
        <span
          className={`absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 rotate-45 border-r border-b ${
            theme === 'dark'
              ? 'border-white/15 bg-[#2a2a2e]/95'
              : 'border-black/10 bg-[#f6f6f9]/95'
          }`}
        />
      </div>
      <motion.button
        ref={ref}
        onClick={handleClick}
        disabled={item.disabled}
        aria-label={item.label}
        whileHover={item.disabled ? undefined : { scale: 1.35, y: -8 }}
        whileTap={item.disabled ? undefined : { scale: 0.92, y: -2 }}
        transition={{ type: 'spring', stiffness: 520, damping: 24, mass: 0.55 }}
        className={`w-11 h-11 sm:w-14 sm:h-14 rounded-[12px] flex items-center justify-center relative ${
          item.disabled ? 'opacity-50 cursor-default' : 'cursor-pointer'
        }`}
      >
        <img
          src={theme === 'dark' ? item.darkIcon : item.lightIcon}
          alt={item.label}
          className="w-11 h-11 sm:w-14 sm:h-14 object-contain rounded-[12px] drop-shadow-lg"
          draggable={false}
        />
      </motion.button>

      <motion.div
        animate={{ opacity: isOpen ? 1 : 0, scale: isOpen ? 1 : 0.4 }}
        className={`w-1 h-1 rounded-full mt-0.5 ${theme === 'dark' ? 'bg-white/85' : 'bg-slate-800/80'}`}
      />
    </div>
  )
}

export function Dock() {
  const { windows } = useWindowStore()
  const theme = useThemeStore(s => s.resolvedTheme)
  const openTypes = new Set(windows.map(w => w.type))
  const isDark = theme === 'dark'

  return (
    <nav aria-label="Application dock" className="fixed bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-[9998] max-w-[calc(100vw-20px)]">
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 220, damping: 25 }}
        className="flex items-end gap-3 sm:gap-5 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-2xl"
        style={{
          background: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.62)',
          backdropFilter: 'blur(24px) saturate(180%)',
          WebkitBackdropFilter: 'blur(22px) saturate(180%)',
          border: isDark ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(255,255,255,0.75)',
          boxShadow: isDark
            ? '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.15)'
            : '0 10px 32px rgba(15,23,42,0.2), inset 0 1px 0 rgba(255,255,255,0.9)',
        }}
      >
        {DOCK_ITEMS.map(item => (
          <DockIcon
            key={item.id}
            item={item}
            isOpen={item.id !== 'trash' && openTypes.has(item.id as AppType)}
          />
        ))}
      </motion.div>
    </nav>
  )
}
