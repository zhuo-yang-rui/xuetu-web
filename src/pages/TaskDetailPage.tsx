import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ChevronRight, Clock, Video, BookMarked, FileText, ArrowLeft,
  CheckCircle2, AlertCircle,
} from 'lucide-react'
import { usePathStore } from '@/store/usePathStore'
import { taskTypeConfig } from '@/data/mockData'
import type { Resource } from '@/types'
import { cn } from '@/lib/utils'

const resourceIcons: Record<string, typeof Video> = {
  course: Video,
  ebook: BookMarked,
  exercise: FileText,
  video: Video,
}

const resourceColors: Record<string, { bg: string; text: string }> = {
  course: { bg: 'bg-blue-50', text: 'text-blue-600' },
  exercise: { bg: 'bg-emerald-50', text: 'text-emerald-600' },
  ebook: { bg: 'bg-violet-50', text: 'text-violet-600' },
  video: { bg: 'bg-blue-50', text: 'text-blue-600' },
}

export function TaskDetailPage() {
  const { id } = useParams()
  const { tasks, toggleSubtask, completeTask } = usePathStore()
  const [notes, setNotes] = useState('')
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('操作成功')

  const task = tasks.find((t) => t.id === id)

  if (!task) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center p-8">
        <AlertCircle className="mb-4 h-12 w-12 text-gray-300" />
        <p className="mb-4 text-gray-500">未找到该任务</p>
        <Link to="/path" className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-500">
          返回学习路径
        </Link>
      </div>
    )
  }

  const completedSubs = task.subtasks.filter((s) => s.completed).length
  const totalSubs = task.subtasks.length
  const subProgress = totalSubs > 0 ? (completedSubs / totalSubs) * 100 : 0
  const cfg = taskTypeConfig[task.type]

  const handleComplete = () => {
    completeTask(task.id)
    setToastMessage('任务已完成')
    setShowToast(true)
    setTimeout(() => setShowToast(false), 2000)
  }

  const handleSaveNotes = () => {
    setToastMessage('笔记已保存')
    setShowToast(true)
    setTimeout(() => setShowToast(false), 2000)
  }

  const handlePostpone = () => {
    setToastMessage('已推迟到明天')
    setShowToast(true)
    setTimeout(() => setShowToast(false), 2000)
  }

  return (
    <div className="p-4 sm:p-6 md:p-8">
      {/* Toast */}
      {showToast && (
        <div className="fixed left-1/2 top-20 z-50 -translate-x-1/2 rounded-lg bg-gray-800 px-4 py-2 text-sm text-white shadow-lg toast-enter">
          {toastMessage}
        </div>
      )}

      {/* Breadcrumb */}
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-500">
        <Link to="/path" className="text-blue-600 hover:text-blue-500">学习路径</Link>
        <ChevronRight size={16} className="text-gray-300" />
        <span>第{task.week}周</span>
        <ChevronRight size={16} className="text-gray-300" />
        <span className="text-gray-800">任务详情</span>
      </nav>

      {/* Task Info Card */}
      <div className="card-hover mb-6 rounded-xl border border-gray-100 bg-white p-4 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="mb-3 text-xl font-bold text-gray-900 sm:text-2xl">{task.title}</h1>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                {task.stage === 'advanced' ? '进阶阶段' : task.stage === 'basic' ? '基础阶段' : '冲刺阶段'}
              </span>
              <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                {cfg.label}
              </span>
              <span className="ml-2 inline-flex items-center gap-1.5 text-sm text-gray-500">
                <Clock size={16} />
                预计 {task.duration}分钟
              </span>
              <span
                className={cn(
                  'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium',
                  task.status === 'completed' && 'bg-emerald-100 text-emerald-700',
                  task.status === 'in-progress' && 'bg-amber-100 text-amber-700',
                  task.status === 'pending' && 'bg-gray-100 text-gray-600'
                )}
              >
                {task.status === 'completed' ? '已完成' : task.status === 'in-progress' ? '进行中' : '待开始'}
              </span>
            </div>
          </div>
          <Link to="/path" className="text-sm text-gray-500 hover:text-gray-700">
            <span className="flex items-center gap-1">
              <ArrowLeft size={14} /> 返回
            </span>
          </Link>
        </div>
      </div>

      {/* Subtask Checklist */}
      <div className="card-hover mb-6 rounded-xl border border-gray-100 bg-white p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">子任务清单</h2>
          <span className="text-sm text-gray-500">{completedSubs} / {totalSubs} 已完成</span>
        </div>
        <div className="mb-5 h-2 w-full overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-blue-600 transition-all"
            style={{ width: `${subProgress}%` }}
          />
        </div>
        <div className="space-y-3">
          {task.subtasks.map((sub) => (
            <label
              key={sub.id}
              className={cn(
                'flex cursor-pointer items-center gap-3 rounded-lg p-3 transition-colors',
                sub.completed ? 'bg-gray-50' : 'bg-gray-50 hover:bg-gray-100'
              )}
            >
              <input
                type="checkbox"
                checked={sub.completed}
                onChange={() => toggleSubtask(task.id, sub.id)}
                className={cn(
                  'h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500',
                  sub.completed && 'animate-scale-in'
                )}
              />
              <span className={cn('flex-1 text-sm', sub.completed ? 'text-gray-400 line-through' : 'text-gray-700')}>
                {sub.title}
              </span>
              <span className="text-xs text-gray-400">{sub.duration}分钟</span>
            </label>
          ))}
        </div>
      </div>

      {/* Related Resources */}
      <div className="card-hover mb-6 rounded-xl border border-gray-100 bg-white p-4 sm:p-6">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">相关资源</h2>
        <div className="space-y-3">
          {task.resources.length === 0 && <p className="text-sm text-gray-400">暂无关联资源</p>}
          {task.resources.map((res: Resource) => {
            const Icon = resourceIcons[res.type] ?? FileText
            const colors = resourceColors[res.type] ?? resourceColors.course
            return (
              <div
                key={res.id}
                className="flex items-center justify-between rounded-lg border border-gray-100 p-3 transition-all hover:border-blue-200 hover:shadow-sm sm:p-4"
              >
                <div className="flex items-center gap-3">
                  <div className={cn('flex h-10 w-10 items-center justify-center rounded-lg', colors.bg)}>
                    <Icon className={cn('h-5 w-5', colors.text)} />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-800">{res.title}</div>
                    <div className="text-xs text-gray-400">
                      {res.type === 'course' ? '视频教程' : res.type === 'exercise' ? '习题' : res.type === 'ebook' ? '电子书' : '视频教程'} | {res.source}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => window.open('https://example.com', '_blank')}
                  className="text-sm font-medium text-blue-600 transition-transform hover:text-blue-500 active:scale-95"
                >
                  前往学习
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {/* Notes Area */}
      <div className="card-hover mb-6 rounded-xl border border-gray-100 bg-white p-4 sm:p-6">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">学习笔记</h2>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="h-32 w-full resize-none rounded-lg border border-gray-200 p-4 text-sm text-gray-700 transition-colors focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="在此记录学习心得和重点笔记..."
        />
        <div className="mt-3 flex justify-end">
          <button
            onClick={handleSaveNotes}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-500"
          >
            保存笔记
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={handleComplete}
          disabled={task.status === 'completed'}
          className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span className="flex items-center gap-1">
            <CheckCircle2 size={18} /> {task.status === 'completed' ? '已完成' : '标记完成'}
          </span>
        </button>
        <button
          onClick={handlePostpone}
          className="btn-secondary min-h-[44px] px-4 py-2"
        >
          推迟到明天
        </button>
        <Link to="/path" className="ml-1 text-sm text-gray-500 hover:text-gray-700">
          返回学习路径
        </Link>
      </div>
    </div>
  )
}
