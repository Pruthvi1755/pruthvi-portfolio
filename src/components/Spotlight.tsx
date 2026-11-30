import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Code2,
  Compass,
  ExternalLink,
  FileText,
  Folder,
  FolderGit2,
  Github,
  Mail,
  Search,
  Terminal as TerminalIcon,
} from 'lucide-react'
import { projects } from '../data/projects'
import { PROFILE, SKILL_GROUPS } from '../data/profile'
import { useGitHubRepos } from '../services/github'
import { useThemeStore } from '../store/useThemeStore'
import { useWindowStore } from '../store/useWindowStore'

interface SpotlightResult {
  id: string
  title: string
  subtitle: string
  category: 'Apps' | 'Projects' | 'GitHub Live' | 'Skills' | 'Links'
  Icon: React.ElementType
  action: () => void
}

export function Spotlight() {
  const spotlightOpen = useWindowStore(s => s.spotlightOpen)
  const setSpotlightOpen = useWindowStore(s => s.setSpotlightOpen)
  const openWindow = useWindowStore(s => s.openWindow)
  const openResume = useWindowStore(s => s.openResume)
  const openFinderProject = useWindowStore(s => s.openFinderProject)
  const openSafariSection = useWindowStore(s => s.openSafariSection)

  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const { repos } = useGitHubRepos()
  const isDark = useThemeStore(s => s.resolvedTheme) === 'dark'

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSpotlightOpen(!spotlightOpen)
      } else if (e.key === 'Escape' && spotlightOpen) {
        setSpotlightOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [spotlightOpen, setSpotlightOpen])

  useEffect(() => {
    if (spotlightOpen) {
      setQuery('')
      setSelectedIndex(0)
      window.setTimeout(() => inputRef.current?.focus(), 40)
    }
  }, [spotlightOpen])

  const allItems = useMemo<SpotlightResult[]>(() => {
    const run = (fn: () => void) => () => {
      fn()
      setSpotlightOpen(false)
    }

    const appItems: SpotlightResult[] = [
      {
        id: 'app-safari',
        title: 'Safari — Portfolio Showcase',
        subtitle: 'Featured projects, skills, experience & live GitHub repos',
        category: 'Apps',
        Icon: Compass,
        action: run(() => openWindow('safari')),
      },
      {
        id: 'app-finder',
        title: 'Finder — Project Explorer',
        subtitle: 'Browse project folders, READMEs & screenshots',
        category: 'Apps',
        Icon: Folder,
        action: run(() => openWindow('finder')),
      },
      {
        id: 'app-resume-sde',
        title: 'Resume — Python Backend / SDE-1 (PDF)',
        subtitle: 'Open and download SDE-1 / Python Backend PDF resume',
        category: 'Apps',
        Icon: FileText,
        action: run(() => openResume('sde')),
      },
      {
        id: 'app-resume-analyst',
        title: 'Resume — Data Analyst (PDF)',
        subtitle: 'Open and download Data Analyst (Python, SQL, Power BI) PDF resume',
        category: 'Apps',
        Icon: FileText,
        action: run(() => openResume('analyst')),
      },
      {
        id: 'app-terminal',
        title: 'Terminal',
        subtitle: 'Run whoami, projects, github, show tech stack',
        category: 'Apps',
        Icon: TerminalIcon,
        action: run(() => openWindow('terminal')),
      },
      {
        id: 'app-contact',
        title: 'Contact Me',
        subtitle: `${PROFILE.email} · GitHub · LeetCode · LinkedIn`,
        category: 'Apps',
        Icon: Mail,
        action: run(() => openWindow('contact')),
      },
    ]

    const projectItems: SpotlightResult[] = projects.map(p => ({
      id: `proj-${p.id}`,
      title: p.name,
      subtitle: `${p.category} · ${p.tech.slice(0, 4).join(', ')}`,
      category: 'Projects',
      Icon: Folder,
      action: run(() => openFinderProject(p.id)),
    }))

    const liveRepoItems: SpotlightResult[] = repos.map(r => ({
      id: `gh-${r.id}`,
      title: r.name,
      subtitle: `${r.language ?? 'Repository'} · Open on GitHub`,
      category: 'GitHub Live',
      Icon: FolderGit2,
      action: run(() => window.open(r.html_url, '_blank', 'noopener,noreferrer')),
    }))

    const skillItems: SpotlightResult[] = SKILL_GROUPS.map(g => ({
      id: `skill-${g.category}`,
      title: g.category,
      subtitle: g.items.join(', '),
      category: 'Skills',
      Icon: Code2,
      action: run(() => openSafariSection('skills')),
    }))

    const linkItems: SpotlightResult[] = [
      {
        id: 'link-github',
        title: 'GitHub Profile',
        subtitle: PROFILE.githubUrl,
        category: 'Links',
        Icon: Github,
        action: run(() => window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer')),
      },
      {
        id: 'link-leetcode',
        title: 'LeetCode Profile',
        subtitle: PROFILE.leetcodeUrl,
        category: 'Links',
        Icon: ExternalLink,
        action: run(() => window.open(PROFILE.leetcodeUrl, '_blank', 'noopener,noreferrer')),
      },
    ]

    return [...appItems, ...projectItems, ...liveRepoItems, ...skillItems, ...linkItems]
  }, [repos, openFinderProject, openResume, openSafariSection, openWindow, setSpotlightOpen])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return allItems.slice(0, 8)
    return allItems
      .filter(
        item =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 10)
  }, [allItems, query])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex(prev => (filtered.length ? (prev + 1) % filtered.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex(prev => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0))
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault()
      filtered[selectedIndex].action()
    }
  }

  return (
    <AnimatePresence>
      {spotlightOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={() => setSpotlightOpen(false)}
          className="fixed inset-0 z-[10000] bg-black/35 backdrop-blur-[2px] flex items-start justify-center pt-[14vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            onClick={e => e.stopPropagation()}
            role="dialog"
            aria-label="Spotlight Search"
            className={`w-full max-w-xl rounded-2xl border backdrop-blur-2xl shadow-[0_32px_80px_rgba(0,0,0,0.45)] overflow-hidden ${
              isDark
                ? 'border-white/20 bg-[rgba(30,30,34,0.88)] text-white'
                : 'border-black/12 bg-[rgba(250,250,252,0.92)] text-slate-900'
            }`}
          >
            <div className={`flex items-center gap-3 px-4 py-3.5 border-b ${isDark ? 'border-white/10' : 'border-black/10'}`}>
              <Search size={18} className={`${isDark ? 'text-white/55' : 'text-slate-400'} flex-shrink-0`} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Spotlight Search — projects, FastAPI, PostgreSQL, resume, GitHub..."
                aria-label="Spotlight search input"
                className={`flex-1 bg-transparent text-sm sm:text-base outline-none ${
                  isDark ? 'text-white placeholder:text-white/40' : 'text-slate-900 placeholder:text-slate-400'
                }`}
              />
              <kbd className={`hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-mono ${isDark ? 'bg-white/10 text-white/60' : 'bg-black/8 text-slate-500'}`}>
                ESC
              </kbd>
            </div>

            <div className="max-h-[54vh] overflow-y-auto py-2 px-2">
              {filtered.length === 0 ? (
                <p className={`py-8 text-center text-xs ${isDark ? 'text-white/45' : 'text-slate-500'}`}>
                  No matching projects, skills, or apps for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIndex
                  return (
                    <button
                      key={item.id}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.action}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                        active
                          ? 'bg-[#007AFF] text-white'
                          : isDark
                            ? 'text-white/85 hover:bg-white/8'
                            : 'text-slate-800 hover:bg-black/5'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          active ? 'bg-white/20' : isDark ? 'bg-white/8' : 'bg-black/6'
                        }`}
                      >
                        <item.Icon size={16} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs sm:text-sm font-medium truncate">{item.title}</p>
                        <p className={`text-[11px] truncate ${active ? 'text-white/85' : isDark ? 'text-white/50' : 'text-slate-500'}`}>
                          {item.subtitle}
                        </p>
                      </div>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-md flex-shrink-0 ${
                          active ? 'bg-white/20 text-white' : isDark ? 'bg-white/8 text-white/55' : 'bg-black/6 text-slate-600'
                        }`}
                      >
                        {item.category}
                      </span>
                    </button>
                  )
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
