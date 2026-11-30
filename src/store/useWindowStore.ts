import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type AppType = 'finder' | 'safari' | 'terminal' | 'resume' | 'gallery' | 'contact' | 'image'

export interface WindowState {
  id: string
  type: AppType
  title: string
  position: { x: number; y: number }
  size: { width: number; height: number }
  zIndex: number
  minimized: boolean
  maximized: boolean
}

interface WindowStore {
  windows: WindowState[]
  activeWindowId: string | null
  zIndexCounter: number
  safariUrl: string
  safariSection: string | null
  finderProjectId: string
  resumeTab: 'sde' | 'analyst'
  imageUrl: string | null
  imageTitle: string | null
  spotlightOpen: boolean
  snapPreview: 'left' | 'right' | null
  iconPositions: Record<string, { x: number; y: number }>
  openWindow: (type: AppType) => void
  openFinderProject: (projectId: string) => void
  openResume: (tab: 'sde' | 'analyst') => void
  openSafariWithUrl: (url: string) => void
  openSafariSection: (section: string) => void
  openImageWithUrl: (url: string, title?: string) => void
  setSafariUrl: (url: string) => void
  setSafariSection: (section: string | null) => void
  setImageUrl: (url: string | null, title?: string) => void
  setFinderProjectId: (projectId: string) => void
  setResumeTab: (tab: 'sde' | 'analyst') => void
  setSpotlightOpen: (open: boolean) => void
  toggleSpotlight: () => void
  setSnapPreview: (side: 'left' | 'right' | null) => void
  snapWindow: (id: string, side: 'left' | 'right') => void
  setIconPosition: (type: AppType, position: { x: number; y: number }) => void
  closeWindow: (id: string) => void
  focusWindow: (id: string) => void
  minimizeWindow: (id: string) => void
  restoreWindow: (id: string) => void
  maximizeWindow: (id: string) => void
  updatePosition: (id: string, position: { x: number; y: number }) => void
  updateSize: (id: string, size: { width: number; height: number }) => void
}

const APP_DEFAULTS: Record<AppType, { title: string; size: { width: number; height: number } }> = {
  finder: { title: 'Finder — Projects', size: { width: 780, height: 520 } },
  safari: { title: 'Safari — Pruthvi T S', size: { width: 960, height: 640 } },
  terminal: { title: 'Terminal — pruthvi@macbook', size: { width: 640, height: 440 } },
  resume: { title: 'Resume.pdf', size: { width: 760, height: 640 } },
  gallery: { title: 'Photos', size: { width: 860, height: 580 } },
  contact: { title: 'Contact Me', size: { width: 560, height: 470 } },
  image: { title: 'Image Viewer', size: { width: 760, height: 600 } },
}

function getResponsiveBounds(preferred: { width: number; height: number }, index: number) {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800
  const topBarHeight = 48
  const dockReserve = 86

  if (vw < 768) {
    return {
      size: {
        width: Math.max(300, vw - 16),
        height: Math.max(320, vh - topBarHeight - dockReserve - 12),
      },
      position: { x: 8, y: topBarHeight + 6 },
    }
  }

  const width = Math.min(preferred.width, vw - 40)
  const height = Math.min(preferred.height, vh - topBarHeight - dockReserve - 16)
  const offset = (index % 5) * 24

  return {
    size: { width, height },
    position: {
      x: Math.max(20, Math.min(vw / 2 - width / 2 + offset, vw - width - 20)),
      y: Math.max(topBarHeight + 8, Math.min(vh / 2 - height / 2 + offset, vh - height - dockReserve)),
    },
  }
}

export const useWindowStore = create<WindowStore>()(
  persist(
    (set, get) => ({
      windows: [],
      activeWindowId: null,
      zIndexCounter: 10,
      safariUrl: 'pruthvi-portfolio-kappa.vercel.app',
      safariSection: null,
      finderProjectId: 'centio-ai',
      resumeTab: 'sde',
      imageUrl: null,
      imageTitle: null,
      spotlightOpen: false,
      snapPreview: null,
      iconPositions: {},

      openWindow: (type: AppType) => {
        const existing = get().windows.find(w => w.type === type)
        if (existing) {
          set(state => ({
            windows: state.windows.map(w =>
              w.id === existing.id ? { ...w, minimized: false } : w
            ),
            activeWindowId: existing.id,
            zIndexCounter: state.zIndexCounter + 1,
          }))
          get().focusWindow(existing.id)
          return
        }

        const id = `${type}-${Date.now()}`
        const zIndex = get().zIndexCounter + 1
        const defaults = APP_DEFAULTS[type]
        const { size, position } = getResponsiveBounds(defaults.size, get().windows.length)

        set(state => ({
          windows: [
            ...state.windows,
            {
              id,
              type,
              title: defaults.title,
              position,
              size,
              zIndex,
              minimized: false,
              maximized: false,
            },
          ],
          activeWindowId: id,
          zIndexCounter: zIndex,
        }))
      },

      openFinderProject: (projectId: string) => {
        set({ finderProjectId: projectId })
        get().openWindow('finder')
      },

      openResume: (tab: 'sde' | 'analyst') => {
        set({ resumeTab: tab })
        get().openWindow('resume')
      },

      openImageWithUrl: (url: string, title = 'Image') => {
        set({ imageUrl: url, imageTitle: title })
        get().openWindow('image')
      },

      openSafariWithUrl: (url: string) => {
        set({ safariUrl: url })
        get().openWindow('safari')
      },

      openSafariSection: (section: string) => {
        set({ safariSection: section })
        get().openWindow('safari')
      },

      setSafariUrl: (url: string) => {
        set({ safariUrl: url })
      },

      setSafariSection: (section: string | null) => {
        set({ safariSection: section })
      },

      setImageUrl: (url: string | null, title = '') => {
        set({ imageUrl: url, imageTitle: title })
      },

      setFinderProjectId: (projectId: string) => {
        set({ finderProjectId: projectId })
      },

      setResumeTab: (tab: 'sde' | 'analyst') => {
        set({ resumeTab: tab })
      },

      setSpotlightOpen: (open: boolean) => {
        set({ spotlightOpen: open })
      },

      toggleSpotlight: () => {
        set(state => ({ spotlightOpen: !state.spotlightOpen }))
      },

      setSnapPreview: (side: 'left' | 'right' | null) => {
        set({ snapPreview: side })
      },

      snapWindow: (id: string, side: 'left' | 'right') => {
        const vw = window.innerWidth
        const vh = window.innerHeight
        const halfWidth = Math.floor(vw / 2)
        set(state => ({
          snapPreview: null,
          windows: state.windows.map(w =>
            w.id === id
              ? {
                  ...w,
                  maximized: false,
                  position: { x: side === 'left' ? 0 : halfWidth, y: 44 },
                  size: { width: halfWidth, height: vh - 44 },
                }
              : w
          ),
        }))
      },

      setIconPosition: (type: AppType, position: { x: number; y: number }) => {
        set(state => ({
          iconPositions: { ...state.iconPositions, [type]: position },
        }))
      },

      closeWindow: (id: string) => {
        set(state => {
          const remaining = state.windows.filter(w => w.id !== id)
          return {
            windows: remaining,
            activeWindowId: remaining.length > 0 ? remaining[remaining.length - 1].id : null,
          }
        })
      },

      focusWindow: (id: string) => {
        const zIndex = get().zIndexCounter + 1
        set(state => ({
          windows: state.windows.map(w =>
            w.id === id ? { ...w, zIndex } : w
          ),
          activeWindowId: id,
          zIndexCounter: zIndex,
        }))
      },

      minimizeWindow: (id: string) => {
        set(state => ({
          windows: state.windows.map(w =>
            w.id === id ? { ...w, minimized: true } : w
          ),
          activeWindowId: null,
        }))
      },

      restoreWindow: (id: string) => {
        set(state => ({
          windows: state.windows.map(w =>
            w.id === id ? { ...w, minimized: false } : w
          ),
          activeWindowId: id,
        }))
        get().focusWindow(id)
      },

      maximizeWindow: (id: string) => {
        const vw = window.innerWidth
        const vh = window.innerHeight
        set(state => ({
          windows: state.windows.map(w =>
            w.id === id
              ? w.maximized
                ? { ...w, maximized: false, ...getResponsiveBounds(APP_DEFAULTS[w.type].size, 0) }
                : {
                    ...w,
                    maximized: true,
                    position: { x: 0, y: 44 },
                    size: { width: vw, height: vh - 44 },
                  }
              : w
          ),
        }))
      },

      updatePosition: (id: string, position: { x: number; y: number }) => {
        set(state => ({
          windows: state.windows.map(w =>
            w.id === id ? { ...w, position } : w
          ),
        }))
      },

      updateSize: (id: string, size: { width: number; height: number }) => {
        set(state => ({
          windows: state.windows.map(w =>
            w.id === id ? { ...w, size } : w
          ),
        }))
      },
    }),
    {
      name: 'macos-portfolio-windows-v2',
      partialize: (state) => ({
        finderProjectId: state.finderProjectId,
      }),
    }
  )
)
