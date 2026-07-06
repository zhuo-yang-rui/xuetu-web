import { HashRouter, Routes, Route } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { IndexPage } from '@/pages/IndexPage'
import { LearningPathPage } from '@/pages/LearningPathPage'
import { TaskDetailPage } from '@/pages/TaskDetailPage'
import { ProgressPage } from '@/pages/ProgressPage'
import { ResourcesPage } from '@/pages/ResourcesPage'
import { ProfilePage } from '@/pages/ProfilePage'
import { ReportPage } from '@/pages/ReportPage'

function App() {
  return (
    <HashRouter>
      <Routes>
        {/* 首页独立布局，无侧边栏 */}
        <Route path="/" element={<IndexPage />} />

        {/* 其余页面共享 AppLayout（侧边栏） */}
        <Route element={<AppLayout />}>
          <Route path="/path" element={<LearningPathPage />} />
          <Route path="/task/:id" element={<TaskDetailPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/report" element={<ReportPage />} />
        </Route>

        {/* 404 兜底 */}
        <Route path="*" element={<IndexPage />} />
      </Routes>
    </HashRouter>
  )
}

export default App
