import { Link, useLocation } from 'react-router-dom'
import {
  CalendarDays, LineChart, Library, BarChart3, User, X,
} from 'lucide-react'
import { useUserStore } from '@/store/useUserStore'
import { useUIStore } from '@/store/useUIStore'
import { usePathStore } from '@/store/usePathStore'

const navItems = [
  { key: 'learning-path', label: '学习路径', to: '/path', icon: CalendarDays },
  { key: 'progress', label: '进度看板', to: '/progress', icon: LineChart },
  { key: 'resources', label: '资源中心', to: '/resources', icon: Library },
  { key: 'report', label: '学习报告', to: '/report', icon: BarChart3 },
  { key: 'profile', label: '用户画像', to: '/profile', icon: User },
]

export function Sidebar() {
  const location = useLocation()
  const { user } = useUserStore()
  const { setSidebarOpen } = useUIStore()
  const { stages, currentWeek, totalWeeks } = usePathStore()

  const currentStage = stages.find((s) => s.current) ?? stages[0]

  const handleNavClick = () => {
    setSidebarOpen(false)
  }

  return (
    <aside className="flex h-full w-[220px] flex-col border-r border-gray-200 bg-white">
      {/* Logo */}
      <div className="flex items-center gap-2.5 border-b border-gray-100 px-5 py-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 10 3 12 0v-5" />
          </svg>
        </div>
        <span className="text-base font-semibold text-gray-800">学途规划师</span>
      </div>

      {/* Stage Progress */}
      <div className="border-b border-gray-100 px-4 py-4">
        <div className="mb-2 text-xs font-medium text-gray-500">当前阶段</div>
        <div className="flex items-center gap-1.5">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-blue-100">
            <div
              className="h-full rounded-full bg-blue-600"
              style={{ width: `${(currentWeek / totalWeeks) * 100}%` }}
            />
          </div>
          <span className="whitespace-nowrap text-xs font-medium text-blue-600">
            {currentStage.name}阶段
          </span>
        </div>
        <div className="mt-1 text-xs text-gray-400">
          第 {currentWeek} 周 / 共 {totalWeeks} 周
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.slice(0, 4).map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.to
          return (
            <Link
              key={item.key}
              to={item.to}
              onClick={handleNavClick}
              data-active={isActive}
              className="nav-item flex items-center gap-3 rounded-lg pl-[10px] pr-3 py-2.5 text-sm font-medium active:scale-[0.98] transition-transform"
            >
              <Icon size={18} strokeWidth={2} />
              <span>{item.label}</span>
            </Link>
          )
        })}
        <div className="mt-4 border-t border-gray-100 pt-4">
          <Link
            to="/profile"
            onClick={handleNavClick}
            data-active={location.pathname === '/profile'}
            className="nav-item flex items-center gap-3 rounded-lg pl-[10px] pr-3 py-2.5 text-sm font-medium active:scale-[0.98] transition-transform"
          >
            <User size={18} strokeWidth={2} />
            <span>用户画像</span>
          </Link>
        </div>
      </nav>

      {/* User Avatar */}
      <div className="border-t border-gray-100 px-4 py-4">
        <Link
          to="/profile"
          onClick={handleNavClick}
          className="flex items-center gap-3 no-underline hover:opacity-80 transition-opacity"
        >
          <div className="h-9 w-9 overflow-hidden rounded-full">
            <img src={user.avatar} alt="头像" className="h-full w-full object-cover" />
          </div>
          <div>
            <div className="text-sm font-medium text-gray-800">{user.name}</div>
            <div className="text-xs text-gray-400">{user.role}</div>
          </div>
        </Link>
      </div>
    </aside>
  )
}

// 移动端抽屉包装
export function MobileSidebar() {
  const { sidebarOpen, setSidebarOpen } = useUIStore()

  if (!sidebarOpen) return null

  return (
    <>
      {/* 遮罩 */}
      <div
        className="fixed inset-0 z-40 bg-black/40 md:hidden"
        onClick={() => setSidebarOpen(false)}
      />
      {/* 抽屉 */}
      <div className="fixed left-0 top-0 z-50 h-full slide-in md:hidden relative">
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 z-10"
          aria-label="关闭侧边栏"
        >
          <X size={20} />
        </button>
        <Sidebar />
      </div>
    </>
  )
}

// 桌面端固定侧边栏
export function DesktopSidebar() {
  return (
    <div className="fixed left-0 top-0 z-30 hidden h-screen md:block">
      <Sidebar />
    </div>
  )
}

export { navItems }
