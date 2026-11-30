import { useEffect, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  Lock,
  PanelLeft,
  Plus,
  RotateCcw,
  Share,
  Shield,
} from 'lucide-react'
import { useThemeStore } from '../../store/useThemeStore'
import { useWindowStore } from '../../store/useWindowStore'
import { PROFILE } from '../../data/profile'
import { SafariContent } from './SafariContent'

const BOOKMARKS = [
  { id: 'overview', label: 'Overview' },
  { id: 'featured', label: 'Featured Projects' },
  { id: 'more-projects', label: 'More Projects' },
  { id: 'github-live', label: 'GitHub Live' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export function SafariApp() {
  const { safariUrl, setSafariUrl, setSafariSection, openWindow } = useWindowStore()
  const isDark = useThemeStore(s => s.resolvedTheme) === 'dark'
  const [inputVal, setInputVal] = useState(safariUrl)
  const [showBookmarks, setShowBookmarks] = useState(true)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    setInputVal(safariUrl)
  }, [safariUrl])

  const navigate = (value: string) => {
    const trimmed = value.trim()
    if (!trimmed) return
    const nextUrl = trimmed.includes('.') && !trimmed.startsWith('http') ? `https://${trimmed}` : trimmed
    setSafariUrl(trimmed)
    if (nextUrl.startsWith('http')) {
      window.open(nextUrl, '_blank', 'noopener,noreferrer')
    }
  }

  const handleNavigate = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') navigate(inputVal)
  }

  const handleReload = () => {
    setReloadKey(prev => prev + 1)
  }

  return (
    <div className={`flex flex-col h-full ${isDark ? 'bg-[#111111]' : 'bg-white'}`}>
      {/* macOS Safari Toolbar */}
      <div
        className={`flex items-center gap-2 px-3 py-2 border-b transition-colors ${
          isDark
            ? 'border-white/10 bg-[#262629] text-white'
            : 'border-black/10 bg-[#f6f6f7] text-slate-800'
        }`}
        data-no-drag
      >
        <div className="flex items-center gap-0.5">
          <button
            onClick={() => setShowBookmarks(v => !v)}
            title="Toggle Favorites Bar"
            aria-label="Toggle Favorites Bar"
            className={`p-1.5 rounded-md transition-colors ${
              isDark ? 'text-white/65 hover:bg-white/10 hover:text-white' : 'text-slate-600 hover:bg-black/8 hover:text-slate-900'
            }`}
          >
            <PanelLeft size={15} />
          </button>
          <button
            onClick={() => setSafariSection('overview')}
            aria-label="Scroll to top"
            className={`p-1 rounded-md transition-colors hidden sm:inline-flex ${
              isDark ? 'text-white/45 hover:bg-white/10 hover:text-white' : 'text-slate-400 hover:bg-black/8 hover:text-slate-800'
            }`}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            disabled
            aria-label="Forward"
            className={`p-1 rounded-md opacity-30 cursor-not-allowed hidden sm:inline-flex`}
          >
            <ChevronRight size={16} />
          </button>
          <span
            title="Tracking Protection Active"
            className={`p-1.5 hidden sm:inline-flex ${isDark ? 'text-white/50' : 'text-slate-500'}`}
          >
            <Shield size={14} />
          </span>
        </div>

        {/* Centered Rounded Safari URL Bar */}
        <div
          className={`flex-1 max-w-xl mx-auto flex items-center gap-2 rounded-lg px-3 py-1 border min-w-0 ${
            isDark
              ? 'bg-white/8 border-white/10 text-white'
              : 'bg-black/[0.05] border-black/10 text-slate-800'
          }`}
        >
          <Lock size={11} className={`${isDark ? 'text-white/50' : 'text-slate-500'} flex-shrink-0`} />
          <input
            type="text"
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            onKeyDown={handleNavigate}
            aria-label="Safari address bar"
            className={`flex-1 min-w-0 bg-transparent text-[12px] text-center outline-none truncate ${
              isDark ? 'text-white/90 placeholder:text-white/35' : 'text-slate-800 placeholder:text-slate-400'
            }`}
            placeholder="Search or enter website name"
          />
          <button
            onClick={handleReload}
            title="Reload Portfolio View"
            aria-label="Reload Portfolio View"
            className={`p-0.5 rounded transition-colors flex-shrink-0 ${
              isDark ? 'text-white/55 hover:text-white' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <RotateCcw size={12} />
          </button>
        </div>

        {/* Right Safari Actions */}
        <div className="flex items-center gap-0.5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Open GitHub Profile"
            aria-label="Open GitHub Profile"
            className={`p-1.5 rounded-md transition-colors ${
              isDark ? 'text-white/65 hover:bg-white/10 hover:text-white' : 'text-slate-600 hover:bg-black/8 hover:text-slate-900'
            }`}
          >
            <Share size={14} />
          </a>
          <button
            onClick={() => openWindow('resume')}
            title="Open Resume"
            aria-label="Open Resume"
            className={`p-1.5 rounded-md transition-colors ${
              isDark ? 'text-white/65 hover:bg-white/10 hover:text-white' : 'text-slate-600 hover:bg-black/8 hover:text-slate-900'
            }`}
          >
            <Plus size={15} />
          </button>
          <button
            onClick={() => openWindow('finder')}
            title="Open Projects in Finder"
            aria-label="Open Projects in Finder"
            className={`p-1.5 rounded-md transition-colors hidden sm:inline-flex ${
              isDark ? 'text-white/65 hover:bg-white/10 hover:text-white' : 'text-slate-600 hover:bg-black/8 hover:text-slate-900'
            }`}
          >
            <Copy size={13} />
          </button>
        </div>
      </div>

      {/* macOS Safari Favorites / Tabs Pill Strip */}
      {showBookmarks && (
        <div
          className={`flex items-center gap-1.5 px-3 py-1.5 border-b overflow-x-auto no-scrollbar transition-colors ${
            isDark
              ? 'border-white/8 bg-[#1e1e21]'
              : 'border-black/8 bg-[#ededf0]'
          }`}
          data-no-drag
        >
          {BOOKMARKS.map(bm => (
            <button
              key={bm.id}
              onClick={() => setSafariSection(bm.id)}
              className={`px-3 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-colors ${
                isDark
                  ? 'bg-white/[0.06] hover:bg-white/[0.14] text-white/80 hover:text-white'
                  : 'bg-white/80 hover:bg-white text-slate-700 hover:text-slate-950 shadow-sm'
              }`}
            >
              {bm.label}
            </button>
          ))}
          <button
            onClick={() => openWindow('resume')}
            className={`px-3 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-colors ${
              isDark
                ? 'bg-[#ff3b6b]/20 hover:bg-[#ff3b6b]/30 text-[#ff7096]'
                : 'bg-[#ff3b6b]/12 hover:bg-[#ff3b6b]/20 text-[#d91b4c]'
            }`}
          >
            Resume.pdf
          </button>
        </div>
      )}

      <SafariContent key={reloadKey} />
    </div>
  )
}
