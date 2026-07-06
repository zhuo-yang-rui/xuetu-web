import { useState, useMemo } from 'react'
import { Search, Star, Heart, ExternalLink, Plus, Video, BookMarked, FileText, BookOpen } from 'lucide-react'
import { resources as initialResources, notes, resourceTypeConfig, resourceLevelConfig } from '@/data/mockData'
import type { Resource } from '@/types'
import { cn } from '@/lib/utils'

const filterTypes = [
  { key: 'all', label: '全部' },
  { key: 'course', label: '课程' },
  { key: 'exercise', label: '习题' },
  { key: 'ebook', label: '电子书' },
  { key: 'video', label: '视频教程' },
]

const resourceIcons: Record<string, typeof Video> = {
  course: Video,
  ebook: BookMarked,
  exercise: FileText,
  video: Video,
}

export function ResourcesPage() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [favorites, setFavorites] = useState<Set<string>>(
    new Set(initialResources.filter((r) => r.favorite).map((r) => r.id))
  )
  const [animatingHeart, setAnimatingHeart] = useState<string | null>(null)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [showNoteForm, setShowNoteForm] = useState(false)
  const [noteTitle, setNoteTitle] = useState('')
  const [noteContent, setNoteContent] = useState('')

  const filtered = useMemo(() => {
    return initialResources.filter((r) => {
      const matchSearch = r.title.toLowerCase().includes(search.toLowerCase()) ||
        r.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
      const matchFilter = filter === 'all' || r.type === filter
      return matchSearch && matchFilter
    })
  }, [search, filter])

  const toggleFavorite = (id: string) => {
    setAnimatingHeart(id)
    setTimeout(() => setAnimatingHeart(null), 400)
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const handleAddToPlan = () => {
    setToastMessage('已加入学习计划')
    setShowToast(true)
    setTimeout(() => setShowToast(false), 2000)
  }

  const handleSaveNote = () => {
    setToastMessage('笔记已保存')
    setShowToast(true)
    setTimeout(() => setShowToast(false), 2000)
    setNoteTitle('')
    setNoteContent('')
    setShowNoteForm(false)
  }

  const handleCancelNote = () => {
    setNoteTitle('')
    setNoteContent('')
    setShowNoteForm(false)
  }

  return (
    <div className="p-4 sm:p-6 md:p-8">
      {/* Search Bar */}
      <div className="mb-4 flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索资源..."
            className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>

      {/* Filter Tags */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        {filterTypes.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={cn(
              'rounded-lg px-4 py-2 text-sm font-medium transition-all active:scale-95 min-h-[36px]',
              filter === f.key
                ? 'bg-blue-600 text-white'
                : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Resource Card Grid */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {filtered.length === 0 && search !== '' ? (
          <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
            <Search size={48} className="text-gray-300 mb-4" />
            <p className="text-gray-500 font-medium mb-1">未找到匹配的资源</p>
            <p className="text-gray-400 text-sm">试试其他关键词或分类</p>
          </div>
        ) : (
          filtered.map((res) => (
            <ResourceCard
              key={res.id}
              resource={res}
              isFavorite={favorites.has(res.id)}
              onToggleFav={() => toggleFavorite(res.id)}
              onAddToPlan={handleAddToPlan}
              isAnimatingHeart={animatingHeart === res.id}
            />
          ))
        )}
      </div>

      {/* Notes Section */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">我的笔记</h2>
          <button
            onClick={() => setShowNoteForm(!showNoteForm)}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-500"
          >
            <span className="flex items-center gap-1">
              <Plus size={16} /> 新建笔记
            </span>
          </button>
        </div>
        {showNoteForm && (
          <div className="mt-3 rounded-lg border border-blue-100 bg-blue-50/50 p-4 animate-[fadeIn_200ms_ease]">
            <input
              type="text"
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              placeholder="笔记标题"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 mb-2"
            />
            <textarea
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="记录你的学习笔记..."
              rows={3}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 resize-none"
            />
            <div className="flex justify-end gap-2 mt-2">
              <button
                onClick={handleCancelNote}
                className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 min-h-[44px]"
              >
                取消
              </button>
              <button
                onClick={handleSaveNote}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-500 min-h-[44px]"
              >
                保存
              </button>
            </div>
          </div>
        )}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {notes.map((note) => (
            <div key={note.id} className="rounded-xl border border-gray-100 bg-white p-5">
              <div className="mb-2 flex items-center gap-2">
                <span
                  className={cn(
                    'inline-flex items-center rounded px-2 py-0.5 text-xs font-medium',
                    note.tagColor === 'blue' && 'bg-blue-100 text-blue-700',
                    note.tagColor === 'emerald' && 'bg-emerald-100 text-emerald-700',
                    note.tagColor === 'violet' && 'bg-violet-100 text-violet-700'
                  )}
                >
                  {note.tag}
                </span>
                <span className="text-xs text-gray-400">{note.date}</span>
              </div>
              <h3 className="mb-2 text-sm font-semibold text-gray-900">{note.title}</h3>
              <p className="line-clamp-3 text-xs text-gray-500">{note.content}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-lg bg-gray-900 px-6 py-3 text-sm font-medium text-white shadow-lg toast-enter">
          {toastMessage}
        </div>
      )}
    </div>
  )
}

function ResourceCard({
  resource, isFavorite, onToggleFav, onAddToPlan, isAnimatingHeart,
}: {
  resource: Resource
  isFavorite: boolean
  onToggleFav: () => void
  onAddToPlan: () => void
  isAnimatingHeart: boolean
}) {
  const typeCfg = resourceTypeConfig[resource.type]
  const levelCfg = resourceLevelConfig[resource.level]
  const Icon = resourceIcons[resource.type] ?? BookOpen

  return (
    <div className="card-hover flex flex-col rounded-xl border border-gray-100 bg-white p-4 sm:p-6">
      {/* Cover */}
      <div className="mb-4 h-36 w-full overflow-hidden rounded-lg">
        {resource.cover ? (
          <img src={resource.cover} alt={resource.title} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet-100 to-violet-200">
            <Icon className="h-12 w-12 text-violet-600" strokeWidth={1.5} />
          </div>
        )}
      </div>
      {/* Tags */}
      <div className="mb-2 flex items-center gap-2">
        <span className={cn('inline-flex items-center rounded px-2 py-0.5 text-xs font-medium', typeCfg.bg, typeCfg.color)}>
          {typeCfg.label}
        </span>
        <span className={cn('inline-flex items-center rounded px-2 py-0.5 text-xs font-medium', levelCfg.bg, levelCfg.color)}>
          {levelCfg.label}
        </span>
      </div>
      {/* Title */}
      <h3 className="mb-1 text-base font-semibold text-gray-900">{resource.title}</h3>
      <p className="mb-2 text-xs text-gray-400">{resource.source}</p>
      {/* Rating */}
      <div className="mb-4 flex items-center gap-1">
        <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
        <span className="text-sm font-medium text-gray-700">{resource.rating}</span>
      </div>
      {/* Actions */}
      <div className="mt-auto flex items-center gap-2">
        <button
          onClick={() => window.open('https://example.com', '_blank')}
          className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-blue-500 active:scale-95"
        >
          <span className="flex items-center justify-center gap-1">
            开始学习 <ExternalLink size={14} />
          </span>
        </button>
        <button
          onClick={onAddToPlan}
          className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50"
        >
          加入计划
        </button>
        <button
          onClick={onToggleFav}
          className={cn(
            'p-2 transition-colors',
            isFavorite ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
          )}
          aria-label="收藏"
        >
          <Heart className={cn('h-4 w-4', isFavorite && 'fill-red-500', isAnimatingHeart && 'animate-scale-in')} />
        </button>
      </div>
    </div>
  )
}
