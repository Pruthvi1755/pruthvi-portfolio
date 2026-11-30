import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { motion } from 'framer-motion'
import { useWindowStore } from '../store/useWindowStore'
import { useThemeStore } from '../store/useThemeStore'
import { featuredProjects } from '../data/projects'
import { PROFILE } from '../data/profile'
import folderIcon from '@/assets/Folder.png'
import wallpaperDark from '@/assets/wallpaper_dark.png'
import wallpaperLight from '@/assets/wallpaper_light.png'

interface DesktopIcon {
  id: string
  label: string
  project: string
}

const DESKTOP_ICONS: DesktopIcon[] = featuredProjects.map(p => ({
  id: p.id,
  label: p.shortLabel,
  project: p.id,
}))

type DesktopIconPositions = Record<string, { x: number; y: number }>

const DEFAULT_ICON_POSITIONS: DesktopIconPositions = {
  'centio-ai': { x: 24, y: 74 },
  'meal-loop': { x: 24, y: 204 },
  'sp-roadmap': { x: 24, y: 334 },
  'datamind-ai': { x: 146, y: 74 },
  'phish-guard': { x: 146, y: 204 },
  'supply-chain-dashboard': { x: 146, y: 334 },
}

const ICON_STORAGE_KEY = 'macos-portfolio-desktop-icons-v2'

function loadIconPositions(): DesktopIconPositions {
  if (typeof window === 'undefined') return DEFAULT_ICON_POSITIONS

  try {
    const stored = window.localStorage.getItem(ICON_STORAGE_KEY)
    if (!stored) return DEFAULT_ICON_POSITIONS
    return { ...DEFAULT_ICON_POSITIONS, ...JSON.parse(stored) }
  } catch {
    return DEFAULT_ICON_POSITIONS
  }
}

function FolderIcon({
  icon,
  selected,
  position,
  onSelect,
  onOpen,
  onMove,
}: {
  icon: DesktopIcon
  selected: boolean
  position: { x: number; y: number }
  onSelect: () => void
  onOpen: () => void
  onMove: (position: { x: number; y: number }) => void
}) {
  const dragStartRef = useRef({
    pointerX: 0,
    pointerY: 0,
    iconX: 0,
    iconY: 0,
  })
  const isPointerDownRef = useRef(false)
  const didDragRef = useRef(false)

  const handlePointerDown = (event: PointerEvent) => {
    event.stopPropagation()
    onSelect()
    isPointerDownRef.current = true
    didDragRef.current = false
    dragStartRef.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      iconX: position.x,
      iconY: position.y,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: PointerEvent) => {
    if (!isPointerDownRef.current) return

    const dx = event.clientX - dragStartRef.current.pointerX
    const dy = event.clientY - dragStartRef.current.pointerY

    if (Math.hypot(dx, dy) > 4) {
      didDragRef.current = true
    }

    if (didDragRef.current) {
      onMove({
        x: dragStartRef.current.iconX + dx,
        y: dragStartRef.current.iconY + dy,
      })
    }
  }

  const handlePointerUp = (event: PointerEvent) => {
    event.stopPropagation()
    isPointerDownRef.current = false

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }

    if (!didDragRef.current) {
      onOpen()
    }
  }

  const handlePointerCancel = (event: PointerEvent) => {
    isPointerDownRef.current = false
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  return (
    <motion.div
      initial={false}
      whileHover={{ scale: 1.07, filter: 'drop-shadow(0 0 14px rgba(116, 196, 255, 0.5))' }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 520, damping: 28 }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen()
        }
      }}
      role="button"
      aria-label={`Open ${icon.label.replace('\n', ' ')} project`}
      tabIndex={0}
      className="absolute left-0 top-0 flex flex-col items-center gap-1.5 cursor-grab active:cursor-grabbing w-[112px] focus:outline-none touch-none group"
      style={{ left: position.x, top: position.y }}
    >
      <div className={`relative w-16 h-14 rounded-lg p-1 ${selected ? 'bg-white/15 ring-1 ring-white/30' : ''}`}>
        <img src={folderIcon} alt="" className="w-full h-full object-contain drop-shadow-lg" draggable={false} />
      </div>
      <span
        className={`text-white text-xs font-medium text-center leading-tight px-2 py-0.5 rounded-md max-w-[112px] line-clamp-2 whitespace-pre-line transition-colors ${
          selected ? 'bg-blue-600/85' : 'group-hover:bg-blue-600/75'
        }`}
        style={{ textShadow: '0 1px 4px rgba(0,0,0,0.9)' }}
      >
        {icon.label}
      </span>
    </motion.div>
  )
}

export function Desktop() {
  const openFinderProject = useWindowStore(s => s.openFinderProject)
  const openWindow = useWindowStore(s => s.openWindow)
  const toggleSpotlight = useWindowStore(s => s.toggleSpotlight)
  const resolvedTheme = useThemeStore(s => s.resolvedTheme)
  const setMode = useThemeStore(s => s.setMode)
  const desktopRef = useRef<HTMLDivElement>(null)
  const [selectedIcon, setSelectedIcon] = useState<string | null>(null)
  const [iconPositions, setIconPositions] = useState<DesktopIconPositions>(loadIconPositions)
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const isDark = resolvedTheme === 'dark'

  useEffect(() => {
    window.localStorage.setItem(ICON_STORAGE_KEY, JSON.stringify(iconPositions))
  }, [iconPositions])

  useEffect(() => {
    const close = () => setContextMenu(null)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setContextMenu(null)
    }
    window.addEventListener('pointerdown', close)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('pointerdown', close)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const moveIcon = (id: string, nextPosition: { x: number; y: number }) => {
    const clampedPosition = {
      x: Math.max(8, Math.min(nextPosition.x, window.innerWidth - 130)),
      y: Math.max(54, Math.min(nextPosition.y, window.innerHeight - 170)),
    }

    setIconPositions(current => ({ ...current, [id]: clampedPosition }))
  }

  return (
    <div
      ref={desktopRef}
      onPointerDown={event => {
        if (event.target === event.currentTarget) {
          setSelectedIcon(null)
          setContextMenu(null)
        }
      }}
      onContextMenu={event => {
        if (event.target !== event.currentTarget) return
        event.preventDefault()
        setContextMenu({
          x: Math.min(event.clientX, window.innerWidth - 220),
          y: Math.min(event.clientY, window.innerHeight - 250),
        })
      }}
      className="fixed inset-0 pt-11 transition-[background] duration-700"
      style={{
        backgroundImage: `url(${isDark ? wallpaperDark : wallpaperLight})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark ? 'rgba(0,0,0,0.18)' : 'rgba(255,255,255,0.08)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, rgba(0,0,0,0.18), transparent 28%, rgba(0,0,0,0.2))',
        }}
      />

      {/* Desktop Hero + Quick Launch CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.7 }}
        className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center pointer-events-none"
        style={{ paddingBottom: '76px' }}
      >
        <p
          className={`${isDark ? 'text-white/80' : 'text-slate-900/80'} text-base sm:text-xl font-normal mb-2 pointer-events-auto`}
          style={{ textShadow: isDark ? '0 2px 10px rgba(0,0,0,0.6)' : '0 2px 14px rgba(255,255,255,0.75)' }}
        >
          Hey, I&apos;m {PROFILE.shortName}! welcome to my
        </p>

        <h1
          className={`${isDark ? 'text-white' : 'text-slate-950'} font-thin pointer-events-auto cursor-default select-none`}
          style={{
            fontSize: 'clamp(56px, 11vw, 144px)',
            fontFamily: '-apple-system, BlinkMacSystemFont, SF Pro Display, sans-serif',
            fontStyle: 'italic',
            lineHeight: 1.02,
            textShadow: isDark ? '0 4px 28px rgba(0,0,0,0.45)' : '0 4px 24px rgba(255,255,255,0.65)',
          }}
        >
          portfolio.
        </h1>

        <p
          className={`${isDark ? 'text-white/85' : 'text-slate-900/85'} text-xs sm:text-base font-medium mt-3 max-w-xl pointer-events-auto`}
          style={{ textShadow: isDark ? '0 2px 10px rgba(0,0,0,0.65)' : '0 2px 12px rgba(255,255,255,0.8)' }}
        >
          {PROFILE.title} · {PROFILE.graduationBadge}
        </p>
      </motion.div>

      {/* Desktop project folders (hidden on mobile/small tablets so layout stays clean) */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none">
        <div className="pointer-events-auto">
          {DESKTOP_ICONS.map(icon => (
            <FolderIcon
              key={icon.id}
              icon={icon}
              selected={selectedIcon === icon.id}
              position={iconPositions[icon.id] ?? DEFAULT_ICON_POSITIONS[icon.id]}
              onSelect={() => setSelectedIcon(icon.id)}
              onOpen={() => openFinderProject(icon.project)}
              onMove={position => moveIcon(icon.id, position)}
            />
          ))}
        </div>
      </div>

      {/* macOS Desktop Right-Click Context Menu */}
      {contextMenu && (
        <div
          onPointerDown={e => e.stopPropagation()}
          style={{ left: contextMenu.x, top: contextMenu.y }}
          className={`fixed z-[9999] w-52 rounded-xl border backdrop-blur-2xl shadow-2xl p-1.5 text-[13px] ${
            isDark
              ? 'border-white/15 bg-[rgba(32,32,36,0.9)] text-white'
              : 'border-black/10 bg-[rgba(255,255,255,0.92)] text-slate-900'
          }`}
        >
          <button
            onClick={() => { openWindow('safari'); setContextMenu(null) }}
            className="w-full text-left px-3 py-1.5 rounded-lg hover:bg-[#007AFF] hover:text-white transition-colors"
          >
            Open Portfolio (Safari)
          </button>
          <button
            onClick={() => { openWindow('finder'); setContextMenu(null) }}
            className="w-full text-left px-3 py-1.5 rounded-lg hover:bg-[#007AFF] hover:text-white transition-colors"
          >
            Open Projects (Finder)
          </button>
          <button
            onClick={() => { toggleSpotlight(); setContextMenu(null) }}
            className="w-full text-left px-3 py-1.5 rounded-lg hover:bg-[#007AFF] hover:text-white transition-colors flex items-center justify-between group"
          >
            <span>Spotlight Search</span>
            <span className={`text-[11px] font-mono group-hover:text-white/85 ${isDark ? 'text-white/55' : 'text-slate-400'}`}>⌘K</span>
          </button>
          <button
            onClick={() => { openWindow('terminal'); setContextMenu(null) }}
            className="w-full text-left px-3 py-1.5 rounded-lg hover:bg-[#007AFF] hover:text-white transition-colors"
          >
            Open Terminal
          </button>
          <div className={`my-1 border-t ${isDark ? 'border-white/10' : 'border-black/10'}`} />
          <button
            onClick={() => {
              setMode(isDark ? 'light' : 'dark')
              setContextMenu(null)
            }}
            className="w-full text-left px-3 py-1.5 rounded-lg hover:bg-[#007AFF] hover:text-white transition-colors"
          >
            Switch to {isDark ? 'Light' : 'Dark'} Mode
          </button>
          <button
            onClick={() => {
              void navigator.clipboard?.writeText(PROFILE.email)
              setCopiedEmail(true)
              window.setTimeout(() => setCopiedEmail(false), 1500)
              setContextMenu(null)
            }}
            className="w-full text-left px-3 py-1.5 rounded-lg hover:bg-[#007AFF] hover:text-white transition-colors"
          >
            {copiedEmail ? 'Copied Email!' : 'Copy Email Address'}
          </button>
          <button
            onClick={() => {
              setIconPositions(DEFAULT_ICON_POSITIONS)
              setContextMenu(null)
            }}
            className="w-full text-left px-3 py-1.5 rounded-lg hover:bg-[#007AFF] hover:text-white transition-colors"
          >
            Clean Up Desktop Icons
          </button>
        </div>
      )}
      {copiedEmail && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[9999] px-3.5 py-1.5 rounded-full bg-black/75 border border-white/15 text-white text-xs font-medium backdrop-blur-xl shadow-lg pointer-events-none">
          Email copied: {PROFILE.email}
        </div>
      )}
    </div>
  )
}
