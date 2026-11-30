import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Compass, Heart, Images, MapPin, Search, X, ZoomIn } from 'lucide-react'
import { galleryImages } from '../../data/projects'
import { useThemeStore } from '../../store/useThemeStore'

type SidebarSection = 'All Photos' | 'Outdoors' | 'Campus' | 'Favorites'

const SIDEBAR_ITEMS: { label: SidebarSection; Icon: React.ElementType }[] = [
  { label: 'All Photos', Icon: Images },
  { label: 'Outdoors', Icon: Compass },
  { label: 'Campus', Icon: MapPin },
  { label: 'Favorites', Icon: Heart },
]

export function GalleryApp() {
  const isDark = useThemeStore(s => s.resolvedTheme) === 'dark'
  const [selectedSection, setSelectedSection] = useState<SidebarSection>('All Photos')
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [favorites, setFavorites] = useState<number[]>([1, 2])
  const [searchQuery, setSearchQuery] = useState('')

  const filteredImages = galleryImages.filter(img => {
    const matchesSearch = img.alt.toLowerCase().includes(searchQuery.toLowerCase())
    if (!matchesSearch) return false
    if (selectedSection === 'Favorites') return favorites.includes(img.id)
    if (selectedSection === 'Outdoors' || selectedSection === 'Campus') {
      return img.category === selectedSection
    }
    return true
  })

  const selectedImage = galleryImages.find(img => img.id === selectedId)
  const isFavorite = selectedId !== null && favorites.includes(selectedId)

  const toggleFavorite = (id: number) => {
    setFavorites(prev => (prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]))
  }

  return (
    <div
      className={`flex flex-col sm:flex-row h-full selection:bg-blue-500/30 transition-colors ${
        isDark ? 'bg-[#1c1c1e] text-white' : 'bg-white text-slate-900'
      }`}
    >
      {/* Sidebar */}
      <aside
        className={`hidden sm:flex w-48 flex-shrink-0 border-r flex-col py-5 px-3 ${
          isDark
            ? 'bg-[#26262a]/95 border-white/8'
            : 'bg-[#ecebf2]/95 border-black/10'
        }`}
      >
        <div className="px-3 mb-4">
          <span className={`text-[11px] font-bold uppercase tracking-widest ${isDark ? 'text-white/35' : 'text-slate-500'}`}>
            Photos
          </span>
        </div>

        <nav className="space-y-1">
          {SIDEBAR_ITEMS.map(({ label, Icon }) => {
            const isActive = selectedSection === label
            return (
              <button
                key={label}
                onClick={() => setSelectedSection(label)}
                className={`w-full group flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'bg-[#007AFF] text-white shadow-sm'
                    : isDark
                      ? 'text-white/75 hover:bg-white/10 hover:text-white'
                      : 'text-slate-700 hover:bg-black/6 hover:text-slate-950'
                }`}
                data-no-drag
              >
                <Icon size={15} className={isActive ? 'text-white' : 'text-[#007AFF]'} />
                <span>{label}</span>
              </button>
            )
          })}
        </nav>

        <div className="mt-auto px-2">
          <div
            className={`p-3 rounded-xl border text-[11px] ${
              isDark
                ? 'bg-white/5 border-white/8 text-white/55'
                : 'bg-white border-black/8 text-slate-600'
            }`}
          >
            <p className={`font-semibold mb-0.5 ${isDark ? 'text-white/85' : 'text-slate-900'}`}>Personal Gallery</p>
            <span>{galleryImages.length} curated photos</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative" data-no-drag>
        <header
          className={`flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b z-10 ${
            isDark ? 'bg-[#1c1c1e]/95 border-white/8' : 'bg-[#f7f7f9] border-black/10'
          }`}
        >
          <div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight">{selectedSection}</h1>
            <p className={`text-[11px] font-medium ${isDark ? 'text-white/45' : 'text-slate-500'}`}>
              {filteredImages.length} items
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex sm:hidden items-center gap-1 overflow-x-auto">
              {SIDEBAR_ITEMS.map(({ label }) => (
                <button
                  key={label}
                  onClick={() => setSelectedSection(label)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap ${
                    selectedSection === label
                      ? 'bg-[#007AFF] text-white'
                      : isDark
                        ? 'bg-white/8 text-white/70'
                        : 'bg-black/6 text-slate-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search size={13} className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-white/35' : 'text-slate-400'}`} />
              <input
                type="text"
                placeholder="Search photos"
                aria-label="Search photos"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className={`border rounded-full pl-8 pr-3 py-1.5 text-[12px] outline-none transition-all w-36 sm:w-44 ${
                  isDark
                    ? 'bg-white/5 border-white/10 text-white focus:bg-white/10 focus:border-white/25'
                    : 'bg-white border-black/10 text-slate-900 focus:border-black/25'
                }`}
              />
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {filteredImages.length === 0 ? (
            <div className={`h-full flex items-center justify-center text-xs ${isDark ? 'text-white/45' : 'text-slate-500'}`}>
              No photos match the current filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredImages.map(img => (
                <motion.div
                  key={img.id}
                  layoutId={`img-${img.id}`}
                  onClick={() => setSelectedId(img.id)}
                  whileHover={{ scale: 0.99 }}
                  whileTap={{ scale: 0.97 }}
                  className={`relative h-56 sm:h-64 overflow-hidden rounded-2xl cursor-zoom-in group shadow-md border ${
                    isDark ? 'border-white/10' : 'border-black/10'
                  }`}
                >
                  <img
                    src={img.url}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    draggable={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-4">
                    <div className="flex items-center justify-between w-full">
                      <div>
                        <p className="text-[12px] font-semibold text-white">{img.alt}</p>
                        <p className="text-[10px] text-white/75">{img.category}</p>
                      </div>
                      <ZoomIn size={16} className="text-white/85" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        <AnimatePresence>
          {selectedId && selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 z-50 bg-black/92 backdrop-blur-2xl flex items-center justify-center p-6 sm:p-10 text-white"
            >
              <button
                onClick={() => setSelectedId(null)}
                aria-label="Close photo"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/75 hover:bg-white/20 hover:text-white transition-all"
              >
                <X size={18} />
              </button>

              <motion.div
                layoutId={`img-${selectedId}`}
                className="w-full h-full flex flex-col items-center justify-center gap-4"
                onClick={e => e.stopPropagation()}
              >
                <img
                  src={selectedImage.url}
                  alt={selectedImage.alt}
                  className="max-w-full max-h-[75%] object-contain rounded-xl shadow-2xl"
                />
                <div className="flex flex-col items-center gap-1">
                  <h2 className="text-base font-bold text-white/95">{selectedImage.alt}</h2>
                  <p className="text-[11px] text-white/55">{selectedImage.category}</p>
                </div>

                <button
                  onClick={() => toggleFavorite(selectedImage.id)}
                  className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-medium transition-colors ${
                    isFavorite
                      ? 'bg-rose-500/20 border-rose-400/40 text-rose-300'
                      : 'bg-white/8 border-white/15 text-white/75 hover:bg-white/15'
                  }`}
                >
                  <Heart size={14} className={isFavorite ? 'fill-rose-400 text-rose-400' : ''} />
                  {isFavorite ? 'Favorited' : 'Add to Favorites'}
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
