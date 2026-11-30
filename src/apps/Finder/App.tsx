import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Folder,
  FolderGit2,
  Github,
  HardDrive,
  Laptop,
  LayoutGrid,
  List,
  RefreshCw,
  Search,
  Star,
  X,
} from 'lucide-react'
import safariIcon from '@/assets/safari_light.png'
import folderIcon from '@/assets/Folder.png'
import imageFileIcon from '@/assets/finder_image_file.png'
import defaultFileIcon from '@/assets/finder_default_file.png'
import textFileIcon from '@/assets/finder_text_file.png'
import { projects, type Project } from '../../data/projects'
import { PROJECT_READMES } from '../../data/readme'
import { formatRepoDate, useGitHubRepos } from '../../services/github'
import { useThemeStore } from '../../store/useThemeStore'
import { useWindowStore } from '../../store/useWindowStore'

type FileType = 'app' | 'repo' | 'txt' | 'png' | 'folder'

interface FileItem {
  name: string
  kind: string
  type: FileType
  icon: React.ReactNode
  url?: string
  projectId?: string
  content?: string
  meta?: string
}

interface PreviewState {
  file: FileItem
  projectName: string
  description: string
}

function FinderFileIcon({ src, alt }: { src: string; alt: string }) {
  return <img src={src} alt={alt} draggable={false} className="w-full h-full object-contain" />
}

const FILE_ICONS: Record<FileType, React.ReactNode> = {
  app: <FinderFileIcon src={safariIcon} alt="Live app" />,
  repo: <FinderFileIcon src={defaultFileIcon} alt="GitHub repository" />,
  txt: <FinderFileIcon src={textFileIcon} alt="Text file" />,
  png: <FinderFileIcon src={imageFileIcon} alt="Image file" />,
  folder: <FinderFileIcon src={folderIcon} alt="Folder" />,
}

function buildFilesForProject(project: Project): FileItem[] {
  const items: FileItem[] = []

  if (project.liveUrl) {
    items.push({
      name: `${project.id}.app`,
      kind: 'Application (Vercel)',
      type: 'app',
      icon: FILE_ICONS.app,
      url: project.liveUrl,
      meta: 'Live Demo',
    })
  }

  items.push({
    name: 'GitHub Repository.webloc',
    kind: 'GitHub Link',
    type: 'repo',
    icon: FILE_ICONS.repo,
    url: project.githubUrl,
    meta: project.repoName,
  })

  items.push({
    name: 'Overview.txt',
    kind: 'Plain Text',
    type: 'txt',
    icon: FILE_ICONS.txt,
    meta: project.category,
    content: `${project.name}\n${project.tagline}\n\nProblem Solved:\n${project.problemSolved}\n\nKey Features:\n${project.features.map(f => `- ${f}`).join('\n')}\n\nTech Stack:\n${project.tech.join(', ')}\n\nGitHub: ${project.githubUrl}${project.liveUrl ? `\nLive Demo: ${project.liveUrl}` : ''}`,
  })

  if (PROJECT_READMES[project.id]) {
    items.push({
      name: 'README.md',
      kind: 'Markdown',
      type: 'txt',
      icon: FILE_ICONS.txt,
      meta: 'Documentation',
      content: PROJECT_READMES[project.id],
    })
  }

  if (project.screenshots) {
    for (const shot of project.screenshots) {
      items.push({
        name: shot.name,
        kind: 'PNG Image',
        type: 'png',
        icon: FILE_ICONS.png,
        url: shot.url,
        meta: 'Screenshot',
      })
    }
  }

  return items
}

export function FinderApp() {
  const selectedProject = useWindowStore(s => s.finderProjectId)
  const setSelectedProject = useWindowStore(s => s.setFinderProjectId)
  const openResume = useWindowStore(s => s.openResume)
  const openImageWithUrl = useWindowStore(s => s.openImageWithUrl)
  const isDark = useThemeStore(s => s.resolvedTheme) === 'dark'

  const [history, setHistory] = useState<string[]>([selectedProject || 'All Projects'])
  const [historyIdx, setHistoryIdx] = useState(0)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFile, setSelectedFile] = useState<string | null>(null)
  const [preview, setPreview] = useState<PreviewState | null>(null)

  const activeSidebar = history[historyIdx] ?? 'All Projects'
  const { repos, loading: reposLoading, error: reposError, refresh: refreshRepos } = useGitHubRepos()

  const navigateTo = (target: string) => {
    setSelectedFile(null)
    if (target === activeSidebar) return
    const next = history.slice(0, historyIdx + 1)
    next.push(target)
    setHistory(next)
    setHistoryIdx(next.length - 1)
  }

  useEffect(() => {
    if (selectedProject && projects.some(p => p.id === selectedProject) && activeSidebar !== selectedProject) {
      setHistory(prev => {
        const sliced = prev.slice(0, historyIdx + 1)
        return [...sliced, selectedProject]
      })
      setHistoryIdx(prev => prev + 1)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProject])

  const currentProject = projects.find(p => p.id === selectedProject) ?? projects[0]

  const workFolders: FileItem[] = projects.map(p => ({
    name: p.name,
    kind: 'Folder',
    type: 'folder',
    icon: FILE_ICONS.folder,
    projectId: p.id,
    meta: p.category,
  }))

  let visibleFiles: FileItem[] = []
  if (activeSidebar === 'All Projects') {
    visibleFiles = workFolders
  } else if (activeSidebar === 'Resume') {
    visibleFiles = [
      {
        name: 'Pruthvi_TS_Backend_SDE_Resume.pdf',
        kind: 'PDF Document',
        type: 'txt',
        icon: FILE_ICONS.txt,
        projectId: 'sde',
        meta: 'Python Backend / SDE-1',
      },
      {
        name: 'Pruthvi_TS_Data_Analyst_Resume.pdf',
        kind: 'PDF Document',
        type: 'txt',
        icon: FILE_ICONS.txt,
        projectId: 'analyst',
        meta: 'Data Analyst',
      },
    ]
  } else if (activeSidebar !== 'GitHub Live') {
    visibleFiles = buildFilesForProject(currentProject)
  }

  const filteredFiles = visibleFiles.filter(f =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredRepos = repos.filter(
    r =>
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.description ?? '').toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleFileOpen = (file: FileItem) => {
    if (file.type === 'folder' && file.projectId) {
      setSelectedProject(file.projectId)
      navigateTo(file.projectId)
      return
    }

    if (activeSidebar === 'Resume') {
      openResume(file.projectId === 'analyst' ? 'analyst' : 'sde')
      return
    }

    if ((file.type === 'app' || file.type === 'repo') && file.url) {
      window.open(file.url, '_blank', 'noopener,noreferrer')
      return
    }

    if (file.type === 'png' && file.url) {
      openImageWithUrl(file.url, `${currentProject.name} — ${file.name}`)
      return
    }

    setPreview({
      file,
      projectName: currentProject.name,
      description: currentProject.description,
    })
  }

  const favoriteItems = [
    { id: 'All Projects', label: 'Projects', Icon: Folder },
    { id: 'GitHub Live', label: 'GitHub Live', Icon: FolderGit2 },
    { id: 'Resume', label: 'Resumes', Icon: FileText },
  ]

  const currentFolderLabel =
    activeSidebar === 'All Projects'
      ? 'Projects'
      : activeSidebar === 'GitHub Live'
      ? 'GitHub Live'
      : activeSidebar === 'Resume'
      ? 'Resumes'
      : currentProject.name

  const itemCount = activeSidebar === 'GitHub Live' ? filteredRepos.length : filteredFiles.length

  return (
    <div className={`flex flex-col sm:flex-row h-full ${isDark ? 'bg-[#1e1e20] text-white' : 'bg-white text-[#1d1d1f]'}`}>
      {/* Desktop Sidebar (macOS translucent style) */}
      <aside
        className={`hidden sm:flex w-52 flex-shrink-0 flex-col py-3 gap-4 border-r overflow-y-auto ${
          isDark
            ? 'bg-[#26262a]/95 border-white/10'
            : 'bg-[#ecebf2]/95 border-black/10'
        }`}
      >
        <div>
          <p className={`px-3.5 text-[11px] font-semibold mb-1 ${isDark ? 'text-white/40' : 'text-slate-500'}`}>
            Favourites
          </p>
          {favoriteItems.map(({ id, label, Icon }) => {
            const isActive = activeSidebar === id
            return (
              <button
                key={id}
                onClick={() => navigateTo(id)}
                className={`w-[calc(100%-12px)] mx-1.5 flex items-center gap-2.5 px-2.5 py-1.5 text-[12px] text-left transition-colors rounded-md ${
                  isActive
                    ? isDark
                      ? 'bg-white/15 text-white font-medium'
                      : 'bg-black/10 text-slate-900 font-medium'
                    : isDark
                      ? 'text-white/80 hover:bg-white/8'
                      : 'text-slate-700 hover:bg-black/5'
                }`}
              >
                <Icon size={15} className="text-[#007AFF] flex-shrink-0" />
                <span className="truncate">{label}</span>
              </button>
            )
          })}
        </div>

        <div>
          <p className={`px-3.5 text-[11px] font-semibold mb-1 ${isDark ? 'text-white/40' : 'text-slate-500'}`}>
            Work ({projects.length})
          </p>
          {projects.map(project => {
            const isActive = activeSidebar === project.id
            return (
              <button
                key={project.id}
                onClick={() => {
                  setSelectedProject(project.id)
                  navigateTo(project.id)
                }}
                className={`w-[calc(100%-12px)] mx-1.5 flex items-center gap-2.5 px-2.5 py-1.5 text-[12px] text-left transition-colors rounded-md ${
                  isActive
                    ? isDark
                      ? 'bg-white/15 text-white font-medium'
                      : 'bg-black/10 text-slate-900 font-medium'
                    : isDark
                      ? 'text-white/80 hover:bg-white/8'
                      : 'text-slate-700 hover:bg-black/5'
                }`}
              >
                <Folder size={14} className="text-[#007AFF] flex-shrink-0" />
                <span className="truncate">{project.name}</span>
              </button>
            )
          })}
        </div>

        <div className="mt-auto">
          <p className={`px-3.5 text-[11px] font-semibold mb-1 ${isDark ? 'text-white/40' : 'text-slate-500'}`}>
            Locations
          </p>
          <div className={`mx-1.5 px-2.5 py-1.5 flex items-center gap-2.5 text-[12px] ${isDark ? 'text-white/70' : 'text-slate-700'}`}>
            <Laptop size={14} className={isDark ? 'text-white/55' : 'text-slate-500'} />
            <span className="truncate">Pruthvi&apos;s MacBook</span>
          </div>
        </div>
      </aside>

      {/* Mobile top switcher */}
      <div
        className={`sm:hidden flex items-center gap-1.5 px-3 py-2 border-b overflow-x-auto ${
          isDark ? 'border-white/10 bg-[#252528]' : 'border-black/10 bg-[#f2f2f6]'
        }`}
        data-no-drag
      >
        {favoriteItems.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => navigateTo(id)}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap ${
              activeSidebar === id
                ? 'bg-[#007AFF] text-white'
                : isDark
                  ? 'bg-white/10 text-white/75'
                  : 'bg-black/6 text-slate-700'
            }`}
          >
            {label}
          </button>
        ))}
        {projects.map(project => (
          <button
            key={project.id}
            onClick={() => {
              setSelectedProject(project.id)
              navigateTo(project.id)
            }}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap ${
              activeSidebar === project.id
                ? 'bg-[#007AFF] text-white'
                : isDark
                  ? 'bg-white/10 text-white/75'
                  : 'bg-black/6 text-slate-700'
            }`}
          >
            {project.shortLabel.replace('\n', ' ')}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className={`flex-1 flex flex-col overflow-hidden min-w-0 ${isDark ? 'bg-[#1e1e20]' : 'bg-white'}`}>
        {/* macOS Finder Toolbar */}
        <div
          className={`flex items-center justify-between gap-2 px-3 py-2 border-b ${
            isDark ? 'border-white/10 bg-[#2a2a2d]' : 'border-black/10 bg-[#f7f7f9]'
          }`}
          data-no-drag
        >
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center gap-0.5">
              <button
                onClick={() => setHistoryIdx(i => Math.max(0, i - 1))}
                disabled={historyIdx === 0}
                aria-label="Back"
                className={`p-1 rounded-md transition-colors disabled:opacity-30 ${
                  isDark ? 'hover:bg-white/10 text-white/80' : 'hover:bg-black/8 text-slate-700'
                }`}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() => setHistoryIdx(i => Math.min(history.length - 1, i + 1))}
                disabled={historyIdx >= history.length - 1}
                aria-label="Forward"
                className={`p-1 rounded-md transition-colors disabled:opacity-30 ${
                  isDark ? 'hover:bg-white/10 text-white/80' : 'hover:bg-black/8 text-slate-700'
                }`}
              >
                <ChevronRight size={16} />
              </button>
            </div>
            <span className="text-[13px] font-semibold truncate">{currentFolderLabel}</span>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Grid / List View Switcher */}
            <div className={`flex items-center rounded-md p-0.5 border ${isDark ? 'bg-white/6 border-white/10' : 'bg-black/5 border-black/10'}`}>
              <button
                onClick={() => setViewMode('grid')}
                aria-label="Icon view"
                title="Icon View"
                className={`p-1 rounded transition-colors ${
                  viewMode === 'grid'
                    ? isDark
                      ? 'bg-white/18 text-white'
                      : 'bg-white text-slate-900 shadow-sm'
                    : isDark
                      ? 'text-white/50 hover:text-white'
                      : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <LayoutGrid size={13} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                aria-label="List view"
                title="List View"
                className={`p-1 rounded transition-colors ${
                  viewMode === 'list'
                    ? isDark
                      ? 'bg-white/18 text-white'
                      : 'bg-white text-slate-900 shadow-sm'
                    : isDark
                      ? 'text-white/50 hover:text-white'
                      : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <List size={13} />
              </button>
            </div>

            <div
              className={`flex items-center gap-1.5 rounded-md px-2 py-1 border ${
                isDark ? 'bg-white/8 border-white/10' : 'bg-black/[0.04] border-black/10'
              }`}
            >
              <Search size={12} className={isDark ? 'text-white/45' : 'text-slate-400'} />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search"
                aria-label="Search Finder items"
                className={`bg-transparent text-[12px] outline-none w-20 sm:w-28 ${
                  isDark ? 'text-white placeholder:text-white/35' : 'text-slate-900 placeholder:text-slate-400'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Project / Folder Banner */}
        {activeSidebar === 'GitHub Live' ? (
          <div className={`px-4 py-2 border-b flex items-center justify-between gap-2 ${isDark ? 'border-white/8 bg-white/[0.02]' : 'border-black/8 bg-slate-50'}`}>
            <p className={`text-[11px] ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
              Live synced non-featured public repositories from GitHub sorted by update date.
            </p>
            <button
              onClick={refreshRepos}
              disabled={reposLoading}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium border disabled:opacity-50 ${
                isDark ? 'bg-white/8 border-white/12 text-white hover:bg-white/15' : 'bg-white border-black/10 text-slate-800 hover:bg-slate-100'
              }`}
              data-no-drag
            >
              <RefreshCw size={11} className={reposLoading ? 'animate-spin' : ''} />
              Sync
            </button>
          </div>
        ) : activeSidebar !== 'All Projects' && activeSidebar !== 'Resume' ? (
          <div className={`px-4 py-2.5 border-b ${isDark ? 'border-white/8 bg-white/[0.02]' : 'border-black/8 bg-slate-50/80'}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className={`text-[11px] ${isDark ? 'text-white/65' : 'text-slate-600'}`}>{currentProject.description}</p>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                {currentProject.liveUrl && (
                  <a
                    href={currentProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-md bg-[#007AFF] text-white hover:brightness-110 font-medium"
                    data-no-drag
                  >
                    Live <ExternalLink size={10} />
                  </a>
                )}
                <a
                  href={currentProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-md font-medium border ${
                    isDark ? 'bg-white/10 border-white/12 text-white hover:bg-white/15' : 'bg-white border-black/12 text-slate-800 hover:bg-slate-100'
                  }`}
                  data-no-drag
                >
                  <Github size={10} /> GitHub
                </a>
              </div>
            </div>
          </div>
        ) : null}

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto" data-no-drag>
          {activeSidebar === 'GitHub Live' ? (
            <div className="p-4 space-y-2">
              {reposError && (
                <div className="rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-500">
                  {reposError}
                </div>
              )}
              {reposLoading && filteredRepos.length === 0 ? (
                <p className={`text-xs ${isDark ? 'text-white/50' : 'text-slate-500'}`}>Fetching public repositories from GitHub...</p>
              ) : filteredRepos.length === 0 ? (
                <p className={`text-xs ${isDark ? 'text-white/50' : 'text-slate-500'}`}>
                  No additional non-featured public repositories match your filter.
                </p>
              ) : (
                filteredRepos.map(repo => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block rounded-xl border p-3 transition-colors ${
                      isDark
                        ? 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07]'
                        : 'border-black/10 bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold">{repo.name}</span>
                      <span className={`inline-flex items-center gap-1 text-[11px] ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
                        <Star size={11} className="text-amber-500" />
                        {repo.stargazers_count}
                      </span>
                    </div>
                    <p className={`text-[11px] mt-1 line-clamp-2 ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
                      {repo.description || 'Public GitHub repository.'}
                    </p>
                    <div className={`flex items-center gap-3 mt-1.5 text-[10px] ${isDark ? 'text-white/45' : 'text-slate-500'}`}>
                      {repo.language && <span>{repo.language}</span>}
                      <span>Updated {formatRepoDate(repo.updated_at)}</span>
                    </div>
                  </a>
                ))
              )}
            </div>
          ) : viewMode === 'list' ? (
            <div className="text-[12px]">
              <div
                className={`grid grid-cols-12 px-4 py-1.5 text-[11px] font-medium border-b sticky top-0 ${
                  isDark
                    ? 'bg-[#252528] border-white/10 text-white/50'
                    : 'bg-[#f4f4f6] border-black/10 text-slate-500'
                }`}
              >
                <span className="col-span-6">Name</span>
                <span className="col-span-3">Kind</span>
                <span className="col-span-3">Details</span>
              </div>
              {filteredFiles.map(file => {
                const isSelected = selectedFile === file.name
                return (
                  <button
                    key={file.name}
                    onClick={() => {
                      setSelectedFile(file.name)
                      handleFileOpen(file)
                    }}
                    className={`w-full grid grid-cols-12 items-center px-4 py-1.5 text-left transition-colors ${
                      isSelected
                        ? 'bg-[#007AFF] text-white'
                        : isDark
                          ? 'even:bg-white/[0.03] hover:bg-white/[0.06] text-white/90'
                          : 'even:bg-black/[0.025] hover:bg-black/[0.05] text-slate-800'
                    }`}
                  >
                    <span className="col-span-6 flex items-center gap-2.5 min-w-0 pr-2">
                      <span className="w-4 h-4 flex-shrink-0 flex items-center justify-center">{file.icon}</span>
                      <span className="truncate font-medium">{file.name}</span>
                    </span>
                    <span className={`col-span-3 truncate text-[11px] ${isSelected ? 'text-white/85' : isDark ? 'text-white/55' : 'text-slate-500'}`}>
                      {file.kind}
                    </span>
                    <span className={`col-span-3 truncate text-[11px] ${isSelected ? 'text-white/85' : isDark ? 'text-white/55' : 'text-slate-500'}`}>
                      {file.meta ?? '—'}
                    </span>
                  </button>
                )
              })}
            </div>
          ) : (
            <div className="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {filteredFiles.map(file => {
                const isSelected = selectedFile === file.name
                return (
                  <motion.button
                    key={file.name}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className={`flex flex-col items-center gap-2 p-3 rounded-lg group transition-colors ${
                      isSelected
                        ? isDark
                          ? 'bg-white/12'
                          : 'bg-black/8'
                        : isDark
                          ? 'hover:bg-white/[0.06]'
                          : 'hover:bg-black/[0.04]'
                    }`}
                    data-no-drag
                    onClick={() => {
                      setSelectedFile(file.name)
                      handleFileOpen(file)
                    }}
                  >
                    <div className="w-12 h-12 flex items-center justify-center">
                      {file.icon}
                    </div>
                    <span
                      className={`text-[11px] text-center break-words leading-tight line-clamp-2 max-w-[118px] px-1.5 py-0.5 rounded ${
                        isSelected
                          ? 'bg-[#007AFF] text-white'
                          : isDark
                            ? 'text-white/85'
                            : 'text-slate-800'
                      }`}
                    >
                      {file.name}
                    </span>
                  </motion.button>
                )
              })}
            </div>
          )}
        </div>

        {/* macOS Bottom Path Bar + Status Bar (like macOS Finder screenshots) */}
        <footer
          className={`border-t text-[11px] select-none ${
            isDark
              ? 'border-white/10 bg-[#252528] text-white/60'
              : 'border-black/10 bg-[#f4f4f6] text-slate-600'
          }`}
          data-no-drag
        >
          <div className={`px-3 py-1 flex items-center gap-1.5 overflow-x-auto border-b ${isDark ? 'border-white/8' : 'border-black/8'}`}>
            <button
              onClick={() => navigateTo('All Projects')}
              className="inline-flex items-center gap-1 hover:underline flex-shrink-0"
            >
              <HardDrive size={11} />
              <span>Macintosh HD</span>
            </button>
            <span>›</span>
            <button
              onClick={() => navigateTo('All Projects')}
              className="hover:underline flex-shrink-0"
            >
              Pruthvi
            </button>
            <span>›</span>
            <button
              onClick={() => navigateTo('All Projects')}
              className="hover:underline flex-shrink-0"
            >
              Projects
            </button>
            {activeSidebar !== 'All Projects' && (
              <>
                <span>›</span>
                <span className={`font-medium truncate ${isDark ? 'text-white/90' : 'text-slate-900'}`}>
                  {currentFolderLabel}
                </span>
              </>
            )}
          </div>
          <div className="px-3 py-1 text-center text-[10px]">
            {itemCount} {itemCount === 1 ? 'item' : 'items'} · Pruthvi Portfolio Finder
          </div>
        </footer>
      </div>

      <AnimatePresence>
        {preview && <PreviewModal preview={preview} isDark={isDark} onClose={() => setPreview(null)} />}
      </AnimatePresence>
    </div>
  )
}

function PreviewModal({ preview, isDark, onClose }: { preview: PreviewState; isDark: boolean; onClose: () => void }) {
  const { file } = preview

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-sm p-4"
      data-no-drag
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 12 }}
        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
        onClick={e => e.stopPropagation()}
        className={`w-full max-w-lg max-h-[80%] overflow-hidden rounded-xl border shadow-2xl flex flex-col ${
          isDark
            ? 'border-white/15 bg-[rgba(28,28,30,0.98)] text-white'
            : 'border-black/12 bg-white text-slate-900'
        }`}
      >
        <div
          className={`h-10 flex items-center justify-between px-3 border-b flex-shrink-0 ${
            isDark ? 'border-white/8 bg-white/5' : 'border-black/8 bg-slate-50'
          }`}
        >
          <span className="text-[12px] font-medium truncate">{file.name}</span>
          <button
            onClick={onClose}
            aria-label="Close preview"
            className={`w-6 h-6 rounded-md flex items-center justify-center ${
              isDark ? 'text-white/60 hover:bg-white/10 hover:text-white' : 'text-slate-500 hover:bg-black/8 hover:text-slate-900'
            }`}
          >
            <X size={14} />
          </button>
        </div>

        <div className="p-5 font-mono text-[12px] leading-6 whitespace-pre-wrap overflow-y-auto">
          {file.content ?? preview.description}
        </div>
      </motion.div>
    </motion.div>
  )
}
