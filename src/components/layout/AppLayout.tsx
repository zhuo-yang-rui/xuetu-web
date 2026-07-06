import { Outlet } from 'react-router-dom'
import { DesktopSidebar, MobileSidebar } from './Sidebar'
import { TopBar } from './TopBar'

export function AppLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <DesktopSidebar />
      <MobileSidebar />
      <div className="md:ml-[220px]">
        <TopBar />
        <main className="fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
