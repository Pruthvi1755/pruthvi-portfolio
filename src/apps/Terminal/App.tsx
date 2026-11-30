import { useState, useRef, useEffect } from 'react'
import { techStack, projects } from '../../data/projects'
import { ACHIEVEMENTS, EDUCATION, EXPERIENCES, PROFILE } from '../../data/profile'
import { formatRepoDate, useGitHubRepos } from '../../services/github'
import { useThemeStore } from '../../store/useThemeStore'

interface TerminalLine {
  type: 'input' | 'output' | 'header' | 'row' | 'success' | 'blank'
  content: string
  color?: string
  lightColor?: string
}

const INITIAL_LINES: TerminalLine[] = [
  { type: 'header', content: 'Pruthvi T S — Developer Terminal v2.0.0' },
  { type: 'blank', content: '' },
  { type: 'output', content: 'Type "help" for commands, or try "whoami", "show tech stack", "projects", "github".' },
  { type: 'blank', content: '' },
]

export function TerminalApp() {
  const isDark = useThemeStore(s => s.resolvedTheme) === 'dark'
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const { repos, loading: reposLoading, error: reposError } = useGitHubRepos()

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [lines])

  const getCommandOutput = (trimmed: string): TerminalLine[] => {
    switch (trimmed) {
      case 'show tech stack':
      case 'skills':
        return [
          { type: 'blank', content: '' },
          { type: 'header', content: 'Technical Stack' },
          { type: 'blank', content: '' },
          ...techStack.map((s, idx) => ({
            type: 'row' as const,
            content: `${s.category.padEnd(18)}${s.techs}`,
            color: ['#4ade80', '#60a5fa', '#f472b6', '#a78bfa', '#fb923c', '#38bdf8', '#34d399'][idx % 7],
            lightColor: ['#15803d', '#1d4ed8', '#be185d', '#6d28d9', '#c2410c', '#0369a1', '#047857'][idx % 7],
          })),
          { type: 'blank', content: '' },
          { type: 'success', content: `ok  ${techStack.length} skill domains loaded` },
          { type: 'blank', content: '' },
        ]

      case 'whoami':
        return [
          { type: 'blank', content: '' },
          { type: 'header', content: `${PROFILE.name} — ${PROFILE.title}` },
          { type: 'output', content: `Education:  ${PROFILE.graduationBadge} (East Point College of Engineering and Technology)` },
          { type: 'output', content: `Location:   ${PROFILE.location}` },
          { type: 'output', content: 'Focus:      Python, FastAPI, PostgreSQL, SQLAlchemy, React, Docker, Data Analytics' },
          { type: 'output', content: `Status:     ${PROFILE.availability}` },
          { type: 'blank', content: '' },
        ]

      case 'projects':
        return [
          { type: 'blank', content: '' },
          { type: 'header', content: `Curated Projects (${projects.length})` },
          { type: 'blank', content: '' },
          ...projects.map(p => ({
            type: 'row' as const,
            content: `${p.featured ? '[FEATURED]' : '[MORE]    '} ${p.name}${p.liveUrl ? ` -> ${p.liveUrl}` : ''}`,
            color: p.featured ? '#60a5fa' : '#9ca3af',
            lightColor: p.featured ? '#1d4ed8' : '#475569',
          })),
          { type: 'blank', content: '' },
        ]

      case 'experience':
        return [
          { type: 'blank', content: '' },
          { type: 'header', content: 'Experience & Education' },
          { type: 'blank', content: '' },
          ...EXPERIENCES.map(e => ({
            type: 'row' as const,
            content: `• ${e.role} @ ${e.organization} (${e.period})`,
            color: '#4ade80',
            lightColor: '#15803d',
          })),
          ...EDUCATION.map(ed => ({
            type: 'row' as const,
            content: `• ${ed.degree} — ${ed.institution} (${ed.period})`,
            color: '#93c5fd',
            lightColor: '#1d4ed8',
          })),
          { type: 'blank', content: '' },
          ...ACHIEVEMENTS.map(a => ({
            type: 'output' as const,
            content: `★ ${a.title}: ${a.detail}`,
          })),
          { type: 'blank', content: '' },
        ]

      case 'github':
        if (reposLoading) {
          return [
            { type: 'blank', content: '' },
            { type: 'output', content: 'Fetching live repositories from GitHub...' },
            { type: 'blank', content: '' },
          ]
        }
        return [
          { type: 'blank', content: '' },
          { type: 'header', content: `GitHub Live Feed (@${PROFILE.githubUsername})` },
          ...(reposError ? [{ type: 'output' as const, content: `Note: ${reposError}`, color: '#fbbf24', lightColor: '#b45309' }] : []),
          ...(repos.length === 0
            ? [{ type: 'output' as const, content: 'All active public repositories are showcased in Featured Projects.' }]
            : repos.map(r => ({
                type: 'row' as const,
                content: `• ${r.name} (${r.language ?? 'N/A'}) — updated ${formatRepoDate(r.updated_at)} — ${r.html_url}`,
                color: '#60a5fa',
                lightColor: '#1d4ed8',
              }))),
          { type: 'blank', content: '' },
        ]

      case 'socials':
      case 'leetcode':
        return [
          { type: 'blank', content: '' },
          { type: 'row', content: `GitHub:   ${PROFILE.githubUrl}`, color: '#60a5fa', lightColor: '#1d4ed8' },
          { type: 'row', content: `LeetCode: ${PROFILE.leetcodeUrl}`, color: '#fbbf24', lightColor: '#b45309' },
          { type: 'row', content: `LinkedIn: ${PROFILE.linkedinUrl}`, color: '#38bdf8', lightColor: '#0369a1' },
          { type: 'row', content: `Email:    ${PROFILE.email}`, color: '#4ade80', lightColor: '#15803d' },
          { type: 'blank', content: '' },
        ]

      case 'help':
        return [
          { type: 'blank', content: '' },
          { type: 'output', content: 'Available commands:' },
          { type: 'row', content: '  whoami            - Role, education & availability', color: '#60a5fa', lightColor: '#1d4ed8' },
          { type: 'row', content: '  show tech stack   - Categorized technical skills', color: '#60a5fa', lightColor: '#1d4ed8' },
          { type: 'row', content: '  projects          - Featured & curated projects', color: '#60a5fa', lightColor: '#1d4ed8' },
          { type: 'row', content: '  github            - Dynamically synced GitHub repos', color: '#60a5fa', lightColor: '#1d4ed8' },
          { type: 'row', content: '  experience        - Internships, education & achievements', color: '#60a5fa', lightColor: '#1d4ed8' },
          { type: 'row', content: '  socials           - GitHub, LeetCode, LinkedIn & email', color: '#60a5fa', lightColor: '#1d4ed8' },
          { type: 'row', content: '  clear             - Clear terminal output', color: '#60a5fa', lightColor: '#1d4ed8' },
          { type: 'blank', content: '' },
        ]

      default:
        return [
          { type: 'output', content: `Command not found: ${trimmed}. Type "help" for available commands.`, color: '#ef4444', lightColor: '#dc2626' },
          { type: 'blank', content: '' },
        ]
    }
  }

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase()
    const inputLine: TerminalLine = {
      type: 'input',
      content: `@pruthvi % ${cmd}`,
    }

    if (trimmed === 'clear') {
      setLines(INITIAL_LINES)
      setInput('')
      return
    }

    const output = getCommandOutput(trimmed)
    setLines(prev => [...prev, inputLine, ...output])
    setHistory(prev => [cmd, ...prev])
    setHistoryIndex(-1)
    setInput('')
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      if (input.trim()) handleCommand(input)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const newIdx = Math.min(historyIndex + 1, history.length - 1)
      setHistoryIndex(newIdx)
      setInput(history[newIdx] ?? '')
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const newIdx = Math.max(historyIndex - 1, -1)
      setHistoryIndex(newIdx)
      setInput(newIdx === -1 ? '' : history[newIdx])
    }
  }

  function lineColor(line: TerminalLine): string {
    if (!isDark) {
      if (line.lightColor) return line.lightColor
      switch (line.type) {
        case 'header': return '#0f172a'
        case 'input': return '#334155'
        case 'success': return '#15803d'
        default: return '#475569'
      }
    }
    if (line.color) return line.color
    switch (line.type) {
      case 'header': return '#ffffff'
      case 'input': return '#d1d5db'
      case 'success': return '#4ade80'
      default: return '#9ca3af'
    }
  }

  return (
    <div
      className={`flex flex-col h-full font-mono text-[12px] transition-colors ${
        isDark ? 'bg-[#1a1a1c]' : 'bg-white'
      }`}
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex-1 overflow-y-auto px-4 py-3" data-no-drag>
        {lines.map((line, i) => (
          <div
            key={i}
            className={`leading-5 break-words ${line.type === 'blank' ? 'h-2' : ''}`}
            style={{ color: lineColor(line) }}
          >
            {line.type === 'header' ? (
              <span className="font-bold">{line.content}</span>
            ) : (
              line.content
            )}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div
        className={`flex items-center gap-2 px-4 py-2 border-t ${
          isDark ? 'border-white/5' : 'border-black/10'
        }`}
        data-no-drag
      >
        <span className={`select-none flex-shrink-0 ${isDark ? 'text-green-400' : 'text-emerald-700 font-semibold'}`}>
          @pruthvi %
        </span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Terminal command input"
          className={`flex-1 bg-transparent outline-none min-w-0 ${
            isDark ? 'text-white caret-green-400' : 'text-slate-900 caret-emerald-700'
          }`}
          placeholder="Type a command..."
          autoFocus
          spellCheck={false}
          autoComplete="off"
        />
      </div>
    </div>
  )
}
