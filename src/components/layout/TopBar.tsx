import { Menu } from 'lucide-react'
import { useUIStore } from '@/store/useUIStore'

export function TopBar() {
  const { toggleSidebar } = useUIStore()

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-gray-100 bg-white px-4 md:hidden">
      <button
        onClick={toggleSidebar}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600"
        aria-label="打开菜单"
      >
        <Menu size={20} />
      </button>
      <div className="flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-600">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 10 3 12 0v-5" />
          </svg>
        </div>
        <span className="text-sm font-semibold text-gray-800">学途规划师</span>
      </div>
      <div className="w-9" />
    </header>
  )
}
