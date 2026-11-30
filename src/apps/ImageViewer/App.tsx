import { useThemeStore } from '../../store/useThemeStore'
import { useWindowStore } from '../../store/useWindowStore'

export function ImageViewerApp() {
  const imageUrl = useWindowStore(s => s.imageUrl)
  const imageTitle = useWindowStore(s => s.imageTitle)
  const isDark = useThemeStore(s => s.resolvedTheme) === 'dark'

  if (!imageUrl) {
    return (
      <div
        className={`flex items-center justify-center h-full text-[13px] ${
          isDark ? 'bg-[#1a1a1c] text-white/60' : 'bg-[#f4f4f6] text-slate-500'
        }`}
      >
        No image selected.
      </div>
    )
  }

  return (
    <div className={`flex flex-col h-full transition-colors ${isDark ? 'bg-[#141416]' : 'bg-[#f4f4f6]'}`}>
      <div
        className={`flex items-center justify-between px-4 py-2.5 border-b ${
          isDark ? 'border-white/8 bg-[#1e1e21]' : 'border-black/8 bg-white'
        }`}
      >
        <span className={`text-[12px] truncate font-medium ${isDark ? 'text-white/75' : 'text-slate-700'}`}>
          {imageTitle}
        </span>
      </div>
      <div className="flex-1 min-h-0 overflow-hidden p-4" data-no-drag>
        <div
          className={`h-full w-full rounded-xl p-4 flex items-center justify-center border ${
            isDark ? 'bg-[#0f1117] border-white/10' : 'bg-white border-black/10 shadow-sm'
          }`}
        >
          <img src={imageUrl} alt={imageTitle ?? 'Image'} className="max-h-full max-w-full object-contain rounded-lg" />
        </div>
      </div>
    </div>
  )
}
