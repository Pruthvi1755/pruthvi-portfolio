import { useState } from 'react'
import { Download, ExternalLink, FileText, LayoutList } from 'lucide-react'
import sdeResumePdf from '@/assets/resume.pdf'
import analystResumePdf from '@/assets/resume_data_analyst.pdf'
import { ACHIEVEMENTS, EDUCATION, EXPERIENCES, PROFILE, SKILL_GROUPS } from '../../data/profile'
import { featuredProjects } from '../../data/projects'
import { useThemeStore } from '../../store/useThemeStore'
import { useWindowStore } from '../../store/useWindowStore'

const RESUME_DOCS = {
  sde: {
    label: 'Python Backend / SDE-1',
    filename: 'Pruthvi_TS_Backend_SDE_Resume.pdf',
    src: sdeResumePdf,
  },
  analyst: {
    label: 'Data Analyst',
    filename: 'Pruthvi_TS_Data_Analyst_Resume.pdf',
    src: analystResumePdf,
  },
} as const

export function ResumeApp() {
  const resumeTab = useWindowStore(s => s.resumeTab)
  const setResumeTab = useWindowStore(s => s.setResumeTab)
  const isDark = useThemeStore(s => s.resolvedTheme) === 'dark'
  const [viewMode, setViewMode] = useState<'pdf' | 'summary'>('pdf')

  const activeDoc = RESUME_DOCS[resumeTab]

  const handleDownload = () => {
    const a = document.createElement('a')
    a.href = activeDoc.src
    a.download = activeDoc.filename
    a.click()
  }

  return (
    <div className={`flex flex-col h-full transition-colors ${isDark ? 'bg-[#121215] text-white' : 'bg-[#f4f4f6] text-slate-900'}`}>
      <div
        className={`flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b ${
          isDark ? 'border-white/10 bg-[#1f1f24]' : 'border-black/10 bg-[#ececef]'
        }`}
        data-no-drag
      >
        <div className="flex flex-wrap items-center gap-2">
          <div
            className={`flex items-center gap-1 p-1 rounded-lg border ${
              isDark ? 'bg-white/5 border-white/10' : 'bg-black/[0.04] border-black/10'
            }`}
          >
            <button
              onClick={() => {
                setResumeTab('sde')
                setViewMode('pdf')
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                resumeTab === 'sde' && viewMode === 'pdf'
                  ? 'bg-[#007AFF] text-white'
                  : isDark
                    ? 'text-white/65 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Python Backend / SDE
            </button>
            <button
              onClick={() => {
                setResumeTab('analyst')
                setViewMode('pdf')
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                resumeTab === 'analyst' && viewMode === 'pdf'
                  ? 'bg-[#007AFF] text-white'
                  : isDark
                    ? 'text-white/65 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Data Analyst
            </button>
            <button
              onClick={() => setViewMode(viewMode === 'summary' ? 'pdf' : 'summary')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                viewMode === 'summary'
                  ? isDark
                    ? 'bg-white/15 text-white'
                    : 'bg-white text-slate-900 shadow-sm'
                  : isDark
                    ? 'text-white/65 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {viewMode === 'summary' ? <FileText size={12} /> : <LayoutList size={12} />}
              {viewMode === 'summary' ? 'PDF View' : 'Text View'}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={activeDoc.src}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              isDark
                ? 'bg-white/8 hover:bg-white/15 border-white/10 text-white/90'
                : 'bg-white hover:bg-slate-50 border-black/10 text-slate-800'
            }`}
          >
            <ExternalLink size={13} />
            Open PDF
          </a>
          <button
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ff3b6b] hover:bg-[#e62e5c] text-xs font-medium text-white transition-colors"
          >
            <Download size={13} />
            Download PDF
          </button>
        </div>
      </div>

      {viewMode === 'pdf' ? (
        <div className={`flex-1 min-h-0 overflow-hidden p-3 sm:p-5 ${isDark ? 'bg-[#111113]' : 'bg-[#e5e5ea]'}`} data-no-drag>
          <div className="h-full max-w-[780px] mx-auto overflow-hidden rounded-lg bg-white shadow-2xl">
            <iframe
              key={activeDoc.src}
              src={`${activeDoc.src}#toolbar=0&navpanes=0&scrollbar=1`}
              title={`Pruthvi T S — ${activeDoc.label} Resume`}
              className="w-full h-full bg-white"
            />
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-4 sm:p-8" data-no-drag>
          <div
            className={`max-w-3xl mx-auto rounded-2xl border p-6 sm:p-8 space-y-6 ${
              isDark ? 'border-white/10 bg-[#18181c]' : 'border-black/10 bg-white shadow-sm'
            }`}
          >
            <header className={`border-b pb-5 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
              <h1 className="text-2xl font-bold">{PROFILE.name}</h1>
              <p className="text-sm font-medium text-[#ff3b6b] mt-1">{PROFILE.title}</p>
              <p className={`text-xs mt-2 leading-relaxed ${isDark ? 'text-white/65' : 'text-slate-600'}`}>{PROFILE.summary}</p>
              <div className={`flex flex-wrap gap-x-4 gap-y-1 text-xs mt-3 ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
                <span>{PROFILE.location}</span>
                <a href={`mailto:${PROFILE.email}`} className="text-[#007AFF] hover:underline">{PROFILE.email}</a>
                <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="text-[#007AFF] hover:underline">github.com/{PROFILE.githubUsername}</a>
                <a href={PROFILE.leetcodeUrl} target="_blank" rel="noopener noreferrer" className="text-[#007AFF] hover:underline">leetcode.com/u/{PROFILE.leetcodeHandle}</a>
              </div>
            </header>

            <section>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#ff3b6b] mb-2.5">Experience</h2>
              <div className="space-y-4">
                {EXPERIENCES.map(exp => (
                  <div key={exp.role}>
                    <div className="flex flex-wrap justify-between gap-2">
                      <h3 className="text-sm font-semibold">{exp.role} — {exp.organization}</h3>
                      <span className={`text-xs ${isDark ? 'text-white/55' : 'text-slate-500'}`}>{exp.period}</span>
                    </div>
                    <ul className={`mt-1.5 space-y-1 text-xs list-disc list-inside ${isDark ? 'text-white/75' : 'text-slate-700'}`}>
                      {exp.highlights.map((h, i) => <li key={i}>{h}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#ff3b6b] mb-2.5">Key Projects</h2>
              <div className="space-y-3">
                {featuredProjects.slice(0, 4).map(project => (
                  <div
                    key={project.id}
                    className={`rounded-xl border p-3.5 ${
                      isDark ? 'bg-white/[0.03] border-white/8' : 'bg-slate-50 border-black/8'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xs sm:text-sm font-semibold">{project.name}</h3>
                      <div className="flex gap-2 text-[11px]">
                        {project.liveUrl && (
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-[#ff3b6b] hover:underline">
                            Live Demo
                          </a>
                        )}
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-[#007AFF] hover:underline">
                          GitHub
                        </a>
                      </div>
                    </div>
                    <p className={`text-xs mt-1 ${isDark ? 'text-white/70' : 'text-slate-600'}`}>{project.description}</p>
                    <p className={`text-[11px] mt-1.5 ${isDark ? 'text-white/50' : 'text-slate-500'}`}>Stack: {project.tech.join(', ')}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#ff3b6b] mb-2.5">Technical Skills</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SKILL_GROUPS.map(g => (
                  <div key={g.category} className="text-xs">
                    <span className="font-semibold">{g.category}: </span>
                    <span className={isDark ? 'text-white/70' : 'text-slate-600'}>{g.items.join(', ')}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className={`grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t ${isDark ? 'border-white/10' : 'border-black/10'}`}>
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#ff3b6b] mb-2">Education</h2>
                <div className="space-y-2">
                  {EDUCATION.map(edu => (
                    <div key={edu.degree} className="text-xs">
                      <p className="font-semibold">{edu.degree}</p>
                      <p className={isDark ? 'text-white/65' : 'text-slate-600'}>{edu.institution} ({edu.period})</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#ff3b6b] mb-2">Achievements &amp; Certifications</h2>
                <div className={`space-y-1.5 text-xs ${isDark ? 'text-white/75' : 'text-slate-700'}`}>
                  {ACHIEVEMENTS.map(a => (
                    <p key={a.title}>
                      <span className="font-semibold">{a.title}:</span> {a.detail}
                    </p>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  )
}
