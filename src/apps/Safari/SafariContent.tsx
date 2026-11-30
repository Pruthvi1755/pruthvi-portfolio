import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  Award,
  Briefcase,
  ChevronDown,
  Code2,
  ExternalLink,
  FileText,
  FolderGit2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  RefreshCw,
  Star,
} from 'lucide-react'
import footballImg from '../../assets/football_new.jpg'
import bikeImg from '../../assets/bike_new.jpg'
import trekkingImg from '../../assets/trekking_new.jpg'
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  SKILL_GROUPS,
} from '../../data/profile'
import {
  additionalCuratedProjects,
  featuredProjects,
  type Project,
} from '../../data/projects'
import { formatRepoDate, useGitHubRepos } from '../../services/github'
import { useThemeStore } from '../../store/useThemeStore'
import { useWindowStore } from '../../store/useWindowStore'

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

const LANGUAGE_COLORS: Record<string, string> = {
  Python: '#3572A5',
  TypeScript: '#3178C6',
  JavaScript: '#F1E05A',
  'Jupyter Notebook': '#DA5B0B',
  HTML: '#E34C26',
  CSS: '#563D7C',
  SQL: '#e38c00',
}

export function SafariContent() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const safariSection = useWindowStore(s => s.safariSection)
  const setSafariSection = useWindowStore(s => s.setSafariSection)
  const openWindow = useWindowStore(s => s.openWindow)
  const openFinderProject = useWindowStore(s => s.openFinderProject)
  const openImageWithUrl = useWindowStore(s => s.openImageWithUrl)
  const isDark = useThemeStore(s => s.resolvedTheme) === 'dark'

  const {
    repos,
    loading: reposLoading,
    error: reposError,
    rateLimited,
    fromCache,
    lastFetched,
    refresh: refreshRepos,
  } = useGitHubRepos()

  const scrollToSection = (sectionId: string) => {
    const container = scrollContainerRef.current
    if (!container) return
    const target = container.querySelector<HTMLElement>(`[data-section="${sectionId}"]`)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  useEffect(() => {
    if (!safariSection) return
    const timer = window.setTimeout(() => {
      scrollToSection(safariSection)
      setSafariSection(null)
    }, 100)
    return () => window.clearTimeout(timer)
  }, [safariSection, setSafariSection])

  return (
    <div
      ref={scrollContainerRef}
      className={`flex-1 overflow-y-auto scroll-smooth selection:bg-[#ff3b6b]/30 transition-colors ${
        isDark ? 'bg-[#111111] text-white' : 'bg-white text-slate-900'
      }`}
      data-no-drag
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-10 py-14 sm:py-20 pb-28 flex flex-col gap-24 sm:gap-28">
        {/* Old Safari Hero with signature "portfolio." watermark */}
        <motion.section
          data-section="overview"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="min-h-[60vh] flex flex-col items-center justify-center text-center relative overflow-hidden py-8"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-0">
            <h2
              className={`text-7xl sm:text-9xl md:text-[165px] font-black tracking-tighter uppercase ${
                isDark ? 'text-white/[0.045]' : 'text-slate-900/[0.045]'
              }`}
            >
              portfolio.
            </h2>
          </div>

          <p className="text-[#ff3b6b] font-medium text-lg sm:text-xl tracking-wide mb-4 z-10">
            Hey, I&apos;m {PROFILE.shortName}
          </p>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-4 z-10 leading-[1.08]">
            Software Developer <br />
            <span className={isDark ? 'text-white/80' : 'text-slate-600'}>
              Python Backend &amp; Full Stack
            </span>
          </h1>
          <p className={`text-sm sm:text-base max-w-2xl z-10 mb-8 ${isDark ? 'text-white/65' : 'text-slate-600'}`}>
            {PROFILE.graduationBadge} · {PROFILE.location}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 z-10">
            <button
              onClick={() => scrollToSection('featured')}
              className="px-5 py-2.5 rounded-full bg-[#ff3b6b] hover:bg-[#e62e5c] text-white text-sm font-medium transition-all shadow-lg"
            >
              Featured Projects
            </button>
            <button
              onClick={() => openWindow('resume')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-medium transition-all ${
                isDark
                  ? 'border-white/15 bg-white/5 hover:bg-white/10 text-white'
                  : 'border-black/12 bg-slate-100 hover:bg-slate-200 text-slate-900'
              }`}
            >
              <FileText size={15} />
              Resume
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm font-medium transition-all ${
                isDark
                  ? 'border-white/15 bg-white/5 hover:bg-white/10 text-white'
                  : 'border-black/12 bg-slate-100 hover:bg-slate-200 text-slate-900'
              }`}
            >
              <Github size={15} />
              GitHub
            </a>
            <a
              href={PROFILE.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm font-medium transition-all ${
                isDark
                  ? 'border-white/15 bg-white/5 hover:bg-white/10 text-white'
                  : 'border-black/12 bg-slate-100 hover:bg-slate-200 text-slate-900'
              }`}
            >
              <Code2 size={15} />
              LeetCode
            </a>
          </div>

          <button
            onClick={() => scrollToSection('about')}
            aria-label="Scroll down to About"
            className="mt-12 animate-bounce z-10"
          >
            <ChevronDown className={`${isDark ? 'text-white/30' : 'text-slate-400'} w-7 h-7`} />
          </button>
        </motion.section>

        {/* Old Safari Glassmorphic About Me Card */}
        <motion.section
          data-section="about"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeInUp}
          className="relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          <div
            className={`relative p-8 sm:p-12 rounded-3xl border backdrop-blur-md shadow-xl overflow-hidden text-center md:text-left ${
              isDark
                ? 'border-white/8 bg-white/5'
                : 'border-black/8 bg-slate-50/90'
            }`}
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-5 flex items-center justify-center md:justify-start gap-3">
              <Briefcase className="text-[#ff3b6b] w-7 h-7" />
              About Me
            </h2>
            <p className={`text-base sm:text-lg leading-relaxed font-light ${isDark ? 'text-white/75' : 'text-slate-700'}`}>
              {PROFILE.summary}
            </p>
          </div>
        </motion.section>

        {/* Featured Projects (6) */}
        <section data-section="featured">
          <SectionTitle
            isDark={isDark}
            eyebrow="Curated Work"
            title="Featured Projects"
            subtitle="Production FastAPI services, PostgreSQL data models, ML inference systems, and decision analytics dashboards."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
            {featuredProjects.map(project => (
              <FeaturedProjectCard
                key={project.id}
                project={project}
                isDark={isDark}
                onInspectFinder={() => openFinderProject(project.id)}
                onPreviewImage={url => openImageWithUrl(url, project.name)}
              />
            ))}
          </div>
        </section>

        {/* More Selected Projects */}
        <section data-section="more-projects">
          <SectionTitle
            isDark={isDark}
            eyebrow="Additional Projects"
            title="More Selected Work"
            subtitle="Customer analytics pipelines, multi-workspace task management, and this macOS-inspired portfolio."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
            {additionalCuratedProjects.map(project => (
              <div
                key={project.id}
                className={`rounded-2xl border p-5 flex flex-col transition-all ${
                  isDark
                    ? 'border-white/10 bg-white/[0.04] hover:border-white/20'
                    : 'border-black/10 bg-slate-50 hover:border-black/20 hover:shadow-md'
                }`}
              >
                {project.image && (
                  <button
                    type="button"
                    onClick={() => openImageWithUrl(project.image!, project.name)}
                    className={`mb-4 rounded-xl overflow-hidden border h-36 group text-left ${
                      isDark ? 'border-white/10 bg-black/40' : 'border-black/10 bg-white'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </button>
                )}

                <span className="text-[11px] font-medium text-[#ff3b6b] mb-1">{project.category}</span>
                <h3 className="text-base font-semibold mb-2">{project.name}</h3>
                <p className={`text-xs leading-relaxed mb-3 flex-1 ${isDark ? 'text-white/70' : 'text-slate-600'}`}>
                  {project.description}
                </p>
                <p className={`text-[11px] mb-3 ${isDark ? 'text-white/55' : 'text-slate-500'}`}>
                  <span className={`font-semibold ${isDark ? 'text-white/85' : 'text-slate-800'}`}>Problem solved:</span>{' '}
                  {project.problemSolved}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.slice(0, 6).map(tech => (
                    <span
                      key={tech}
                      className={`px-2 py-0.5 rounded-full text-[11px] border ${
                        isDark
                          ? 'bg-white/6 border-white/10 text-white/75'
                          : 'bg-white border-black/10 text-slate-700'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className={`flex flex-wrap items-center gap-2 pt-3 border-t ${isDark ? 'border-white/8' : 'border-black/8'}`}>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      isDark
                        ? 'bg-white/10 hover:bg-white/15 text-white'
                        : 'bg-slate-200/80 hover:bg-slate-200 text-slate-900'
                    }`}
                  >
                    <Github size={13} />
                    GitHub
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#ff3b6b]/15 hover:bg-[#ff3b6b]/25 text-xs font-medium text-[#ff3b6b] transition-colors"
                    >
                      <ExternalLink size={13} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Dynamic GitHub Repositories */}
        <section data-section="github-live">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <SectionTitle
              isDark={isDark}
              eyebrow="Live GitHub Sync"
              title="Latest Public Repositories"
              subtitle={`Automatically fetched from github.com/${PROFILE.githubUsername}, sorted by latest update with forks, archived, and practice repos excluded.`}
            />
            <div className="flex items-center gap-2.5 flex-shrink-0">
              {lastFetched && (
                <span className={`text-[11px] ${isDark ? 'text-white/45' : 'text-slate-500'}`}>
                  {fromCache ? 'Cached' : 'Synced'} ·{' '}
                  {new Date(lastFetched).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              )}
              <button
                onClick={refreshRepos}
                disabled={reposLoading}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium disabled:opacity-50 transition-colors ${
                  isDark
                    ? 'border-white/15 bg-white/5 hover:bg-white/10 text-white'
                    : 'border-black/12 bg-slate-100 hover:bg-slate-200 text-slate-900'
                }`}
              >
                <RefreshCw size={13} className={reposLoading ? 'animate-spin' : ''} />
                Refresh
              </button>
            </div>
          </div>

          {reposError && (
            <div
              role="status"
              className={`mt-5 rounded-xl border px-4 py-3 text-xs flex items-center justify-between gap-3 ${
                rateLimited
                  ? 'border-amber-500/35 bg-amber-500/10 text-amber-500'
                  : 'border-red-500/35 bg-red-500/10 text-red-500'
              }`}
            >
              <span>{reposError}</span>
              <button
                onClick={refreshRepos}
                className={`px-2.5 py-1 rounded-md font-medium flex-shrink-0 ${
                  isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/8 hover:bg-black/15 text-slate-900'
                }`}
              >
                Retry
              </button>
            </div>
          )}

          {reposLoading && repos.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
              {[1, 2, 3].map(idx => (
                <div
                  key={idx}
                  className={`h-36 rounded-2xl border p-5 animate-pulse flex flex-col justify-between ${
                    isDark ? 'border-white/10 bg-white/[0.03]' : 'border-black/10 bg-slate-100'
                  }`}
                >
                  <div className={`h-4 w-2/3 rounded ${isDark ? 'bg-white/10' : 'bg-slate-200'}`} />
                  <div className="space-y-2">
                    <div className={`h-3 w-full rounded ${isDark ? 'bg-white/5' : 'bg-slate-200'}`} />
                    <div className={`h-3 w-4/5 rounded ${isDark ? 'bg-white/5' : 'bg-slate-200'}`} />
                  </div>
                  <div className={`h-3 w-1/2 rounded ${isDark ? 'bg-white/10' : 'bg-slate-200'}`} />
                </div>
              ))}
            </div>
          ) : repos.length === 0 ? (
            <div
              className={`mt-6 rounded-2xl border border-dashed p-8 text-center ${
                isDark ? 'border-white/15 bg-white/[0.02]' : 'border-black/15 bg-slate-50'
              }`}
            >
              <FolderGit2 className={`w-8 h-8 mx-auto mb-2.5 ${isDark ? 'text-white/35' : 'text-slate-400'}`} />
              <p className="text-sm font-medium">
                All active non-excluded repositories are showcased above.
              </p>
              <p className={`text-xs mt-1 ${isDark ? 'text-white/50' : 'text-slate-500'}`}>
                Any new public repositories pushed to GitHub will appear here automatically.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
              {repos.map(repo => (
                <div
                  key={repo.id}
                  className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all ${
                    isDark
                      ? 'border-white/10 bg-white/[0.04] hover:border-white/25'
                      : 'border-black/10 bg-slate-50 hover:border-black/20 hover:shadow-md'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold hover:text-[#ff3b6b] transition-colors break-words"
                      >
                        {repo.name}
                      </a>
                      <span className={`inline-flex items-center gap-1 text-[11px] flex-shrink-0 ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
                        <Star size={12} className="text-amber-500" />
                        {repo.stargazers_count}
                      </span>
                    </div>
                    <p className={`text-xs leading-relaxed line-clamp-3 ${isDark ? 'text-white/65' : 'text-slate-600'}`}>
                      {repo.description || 'Public GitHub repository — view source code, architecture, and commit history.'}
                    </p>
                  </div>

                  <div
                    className={`flex items-center justify-between gap-2 pt-3 border-t text-[11px] ${
                      isDark ? 'border-white/8 text-white/55' : 'border-black/8 text-slate-500'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {repo.language && (
                        <span className="inline-flex items-center gap-1.5 truncate">
                          <span
                            className="w-2 h-2 rounded-full flex-shrink-0"
                            style={{ backgroundColor: LANGUAGE_COLORS[repo.language] ?? '#94a3b8' }}
                          />
                          {repo.language}
                        </span>
                      )}
                      <span className="truncate">Updated {formatRepoDate(repo.updated_at)}</span>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      {repo.homepage && (
                        <a
                          href={repo.homepage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#ff3b6b] hover:underline font-medium"
                        >
                          Live
                        </a>
                      )}
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`font-medium inline-flex items-center gap-1 ${isDark ? 'text-white/85 hover:text-white' : 'text-slate-800 hover:text-black'}`}
                      >
                        Repo <ExternalLink size={11} />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Technical Arsenal (Old Safari pill aesthetic grouped cleanly) */}
        <section data-section="skills">
          <SectionTitle
            isDark={isDark}
            eyebrow="Technical Arsenal"
            title="Skills & Technologies"
            subtitle="Core engineering toolkit across backend APIs, relational databases, frontend interfaces, and analytics."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {SKILL_GROUPS.map(group => (
              <div
                key={group.category}
                className={`rounded-2xl border p-5 ${
                  isDark ? 'border-white/10 bg-white/[0.04]' : 'border-black/10 bg-slate-50'
                }`}
              >
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#ff3b6b] mb-3">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map(item => (
                    <span
                      key={item}
                      className={`px-3 py-1 rounded-full border text-xs font-medium transition-colors ${
                        isDark
                          ? 'border-white/10 bg-white/5 hover:border-[#ff3b6b]/50 text-white/90'
                          : 'border-black/10 bg-white hover:border-[#ff3b6b]/50 text-slate-800'
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience, Education & Achievements */}
        <section data-section="experience">
          <SectionTitle
            isDark={isDark}
            eyebrow="Background"
            title="Experience, Education & Achievements"
            subtitle="Internship engineering experience, computer science degree, technical credentials, and leadership."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold flex items-center gap-2">
                <Briefcase size={16} className="text-[#ff3b6b]" />
                Experience
              </h3>
              {EXPERIENCES.map(exp => (
                <div
                  key={`${exp.role}-${exp.organization}`}
                  className={`rounded-2xl border p-5 ${
                    isDark ? 'border-white/10 bg-white/[0.04]' : 'border-black/10 bg-slate-50'
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <h4 className="text-base font-semibold">{exp.role}</h4>
                    <span className="text-xs text-[#ff3b6b] font-medium">{exp.period}</span>
                  </div>
                  <p className={`text-xs mb-3 ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
                    {exp.organization} · {exp.location}
                  </p>
                  <ul className={`space-y-1.5 text-xs leading-relaxed list-disc list-inside ${isDark ? 'text-white/75' : 'text-slate-700'}`}>
                    {exp.highlights.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-sm font-semibold flex items-center gap-2">
                  <GraduationCap size={16} className="text-[#ff3b6b]" />
                  Education
                </h3>
                {EDUCATION.map(edu => (
                  <div
                    key={edu.degree}
                    className={`rounded-2xl border p-4 ${
                      isDark ? 'border-white/10 bg-white/[0.04]' : 'border-black/10 bg-slate-50'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-sm font-semibold">{edu.degree}</h4>
                      <span className={`text-xs ${isDark ? 'text-white/55' : 'text-slate-500'}`}>{edu.period}</span>
                    </div>
                    <p className={`text-xs mt-1 ${isDark ? 'text-white/65' : 'text-slate-600'}`}>{edu.institution}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold flex items-center gap-2">
                  <Award size={16} className="text-[#ff3b6b]" />
                  Achievements, Certifications & Leadership
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  {ACHIEVEMENTS.map(item => (
                    <div
                      key={item.title}
                      className={`rounded-2xl border p-4 ${
                        isDark ? 'border-white/10 bg-white/[0.04]' : 'border-black/10 bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h4 className="text-sm font-semibold">{item.title}</h4>
                        <span className="text-[11px] text-[#ff3b6b]">{item.context}</span>
                      </div>
                      <p className={`text-xs leading-relaxed ${isDark ? 'text-white/70' : 'text-slate-600'}`}>{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Old Safari "My Life Outside Code" */}
        <section>
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">My Life Outside Code</h2>
            <div className="w-12 h-1 bg-[#ff3b6b] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Football',
                description:
                  'Active football player and team captain, demonstrating leadership, teamwork, and on-field decision-making under pressure.',
                image: footballImg,
              },
              {
                title: 'Adventure & Exploration',
                description:
                  'Passionate about long-distance bike rides and outdoor adventures, building resilience, endurance, and a strong exploratory mindset.',
                image: bikeImg,
              },
              {
                title: 'Trek Leadership',
                description:
                  'Trek Lead at Sahyadri Sanchara experienced in guiding groups through challenging terrain, ensuring safety and coordination.',
                image: trekkingImg,
              },
            ].map(card => (
              <div
                key={card.title}
                className={`group rounded-2xl border overflow-hidden flex flex-col transition-all hover:shadow-xl ${
                  isDark
                    ? 'border-white/10 bg-white/5 hover:border-white/20'
                    : 'border-black/10 bg-slate-50 hover:border-black/20'
                }`}
              >
                <div className="relative h-56 overflow-hidden bg-black/40">
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                </div>
                <div className={`p-6 flex-1 flex flex-col ${isDark ? 'bg-[#161616]' : 'bg-white'}`}>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-[#ff3b6b] transition-colors">
                    {card.title}
                  </h3>
                  <p className={`text-sm leading-relaxed flex-1 ${isDark ? 'text-white/65' : 'text-slate-600'}`}>
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Old Safari "Let's Connect" Circular Icon Row + Resume CTA */}
        <section
          data-section="contact"
          className={`text-center pt-12 border-t ${isDark ? 'border-white/10' : 'border-black/10'}`}
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Let&apos;s Connect</h2>
          <p className={`text-sm mb-8 ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
            {PROFILE.availability} · {PROFILE.location}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href={`mailto:${PROFILE.email}`}
              title="Email"
              aria-label="Email Pruthvi"
              className={`w-13 h-13 p-3.5 rounded-full border flex items-center justify-center hover:text-[#ff3b6b] hover:-translate-y-1 transition-all ${
                isDark ? 'border-white/15 hover:bg-white/10' : 'border-black/12 hover:bg-slate-100'
              }`}
            >
              <Mail size={22} />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              aria-label="GitHub Profile"
              className={`w-13 h-13 p-3.5 rounded-full border flex items-center justify-center hover:text-[#ff3b6b] hover:-translate-y-1 transition-all ${
                isDark ? 'border-white/15 hover:bg-white/10' : 'border-black/12 hover:bg-slate-100'
              }`}
            >
              <Github size={22} />
            </a>
            <a
              href={PROFILE.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="LeetCode"
              aria-label="LeetCode Profile"
              className={`w-13 h-13 p-3.5 rounded-full border flex items-center justify-center hover:text-[#ff3b6b] hover:-translate-y-1 transition-all ${
                isDark ? 'border-white/15 hover:bg-white/10' : 'border-black/12 hover:bg-slate-100'
              }`}
            >
              <Code2 size={22} />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
              aria-label="LinkedIn Profile"
              className={`w-13 h-13 p-3.5 rounded-full border flex items-center justify-center hover:text-[#ff3b6b] hover:-translate-y-1 transition-all ${
                isDark ? 'border-white/15 hover:bg-white/10' : 'border-black/12 hover:bg-slate-100'
              }`}
            >
              <Linkedin size={22} />
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}

function SectionTitle({
  isDark,
  eyebrow,
  title,
  subtitle,
}: {
  isDark: boolean
  eyebrow: string
  title: string
  subtitle: string
}) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff3b6b] mb-1.5">
        {eyebrow}
      </p>
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h2>
      <p className={`text-xs sm:text-sm mt-1.5 max-w-2xl ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
        {subtitle}
      </p>
    </div>
  )
}

function FeaturedProjectCard({
  project,
  isDark,
  onInspectFinder,
  onPreviewImage,
}: {
  project: Project
  isDark: boolean
  onInspectFinder: () => void
  onPreviewImage: (url: string) => void
}) {
  return (
    <article
      className={`rounded-2xl border transition-all overflow-hidden flex flex-col ${
        isDark
          ? 'border-white/10 bg-white/[0.04] hover:border-white/25'
          : 'border-black/10 bg-slate-50 hover:border-black/20 hover:shadow-lg'
      }`}
    >
      {project.image ? (
        <button
          type="button"
          onClick={() => onPreviewImage(project.image!)}
          className={`relative h-48 w-full overflow-hidden group text-left border-b ${
            isDark ? 'bg-black/50 border-white/8' : 'bg-slate-200 border-black/8'
          }`}
        >
          <img
            src={project.image}
            alt={project.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute top-3 left-3">
            <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white">
              {project.category}
            </span>
          </div>
          {project.liveUrl && (
            <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-emerald-200 text-[11px] font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Live on Vercel
            </span>
          )}
        </button>
      ) : (
        <div
          className={`relative h-32 w-full p-5 flex flex-col justify-between border-b ${
            isDark
              ? 'bg-gradient-to-br from-[#1f1c2b] via-[#17171c] to-[#261520] border-white/8'
              : 'bg-gradient-to-br from-slate-100 via-white to-rose-50 border-black/8'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`px-2.5 py-1 rounded-full border text-[11px] font-medium ${
                isDark ? 'bg-white/10 border-white/15 text-white' : 'bg-white border-black/10 text-slate-800'
              }`}
            >
              {project.category}
            </span>
            {project.liveUrl && (
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-medium ${
                  isDark
                    ? 'bg-emerald-500/20 border-emerald-400/30 text-emerald-200'
                    : 'bg-emerald-50 border-emerald-500/30 text-emerald-700'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Live on Vercel
              </span>
            )}
          </div>
          <p className={`text-xs font-mono truncate ${isDark ? 'text-white/65' : 'text-slate-600'}`}>
            github.com/Pruthvi1755/{project.repoName}
          </p>
        </div>
      )}

      <div className="p-5 sm:p-6 flex-1 flex flex-col">
        <h3 className="text-lg font-bold mb-1">{project.name}</h3>
        <p className="text-xs text-[#ff3b6b] font-medium mb-3">{project.tagline}</p>
        <p className={`text-xs sm:text-sm leading-relaxed mb-3 ${isDark ? 'text-white/75' : 'text-slate-700'}`}>
          {project.description}
        </p>

        <div
          className={`rounded-xl border p-3 mb-4 ${
            isDark ? 'bg-white/[0.03] border-white/8' : 'bg-white border-black/8'
          }`}
        >
          <p className={`text-[11px] leading-relaxed ${isDark ? 'text-white/75' : 'text-slate-700'}`}>
            <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>Problem Solved:</span>{' '}
            {project.problemSolved}
          </p>
        </div>

        <ul className={`space-y-1.5 text-xs mb-4 flex-1 list-disc list-inside ${isDark ? 'text-white/70' : 'text-slate-600'}`}>
          {project.features.map((feat, idx) => (
            <li key={idx} className="leading-relaxed">
              {feat}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map(tech => (
            <span
              key={tech}
              className={`px-2.5 py-0.5 rounded-full border text-[11px] ${
                isDark
                  ? 'bg-white/5 border-white/10 text-white/80'
                  : 'bg-white border-black/10 text-slate-700'
              }`}
            >
              {tech}
            </span>
          ))}
        </div>

        <div className={`flex flex-wrap items-center gap-2 pt-3 border-t ${isDark ? 'border-white/8' : 'border-black/8'}`}>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#ff3b6b] hover:bg-[#e62e5c] text-white text-xs font-medium transition-colors"
            >
              <ExternalLink size={13} />
              Live Demo
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-colors ${
              isDark
                ? 'bg-white/10 hover:bg-white/15 text-white'
                : 'bg-slate-200 hover:bg-slate-300 text-slate-900'
            }`}
          >
            <Github size={13} />
            GitHub Repo
          </a>
          <button
            type="button"
            onClick={onInspectFinder}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium transition-colors ml-auto ${
              isDark
                ? 'bg-white/5 hover:bg-white/10 text-white/75 hover:text-white'
                : 'bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-black/8'
            }`}
          >
            Finder Files
          </button>
        </div>
      </div>
    </article>
  )
}
