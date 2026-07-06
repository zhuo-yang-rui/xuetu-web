import { useNavigate } from 'react-router-dom'
import {
  CheckCircle2, Clock, Flame, Target, ChevronLeft, ChevronRight,
} from 'lucide-react'
import { usePathStore } from '@/store/usePathStore'
import { useUserStore } from '@/store/useUserStore'
import { useIsMobile } from '@/hooks/useMediaQuery'
import { taskTypeConfig } from '@/data/mockData'
import type { Task } from '@/types'
import { cn } from '@/lib/utils'

const dayNames = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']

export function LearningPathPage() {
  const navigate = useNavigate()
  const isMobile = useIsMobile()
  const { user } = useUserStore()
  const { stages, currentWeek, totalWeeks, tasks, setCurrentWeek } = usePathStore()

  // 按天分组任务
  const tasksByDay = Array.from({ length: 7 }, (_, i) => i + 1).map((day) =>
    tasks.filter((t) => t.dayOfWeek === day)
  )

  // 本周统计
  const completedCount = tasks.filter((t) => t.status === 'completed').length
  const totalCount = tasks.length
  const completedHours = tasks
    .filter((t) => t.status === 'completed')
    .reduce((sum, t) => sum + t.duration, 0) / 60
  const totalHours = tasks.reduce((sum, t) => sum + t.duration, 0) / 60
  const weekProgress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0

  return (
    <div className="p-4 sm:p-6 md:p-8">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">学习路径</h1>
        <p className="mt-1 text-sm text-gray-500">
          {user.goal} · {totalWeeks}周计划
        </p>
      </div>

      {/* Stage Progress Bar */}
      <div className="mb-6 rounded-xl border border-gray-100 bg-white p-4 sm:p-6 card-hover">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-700">学习阶段</span>
          <span className="text-sm text-gray-500">{Math.round((currentWeek / totalWeeks) * 100)}% 完成</span>
        </div>
        {/* Stage Segments */}
        <div className="mb-2 flex flex-wrap items-center gap-2">
          {stages.map((stage, idx) => (
            <div key={stage.id} className="flex flex-1 items-center gap-2">
              <div
                className={cn(
                  'flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium sm:text-sm',
                  stage.completed && 'bg-emerald-500 text-white',
                  stage.current && 'bg-blue-600 text-white ring-2 ring-blue-200',
                  !stage.completed && !stage.current && 'bg-gray-200 text-gray-500'
                )}
              >
                {stage.completed && <CheckCircle2 size={16} strokeWidth={2.5} />}
                {stage.current && <Clock size={16} strokeWidth={2} />}
                {stage.name} ({stage.weekRange})
              </div>
              {idx < stages.length - 1 && (
                <ChevronRight className="hidden h-5 w-5 shrink-0 text-gray-300 sm:block" />
              )}
            </div>
          ))}
        </div>
        {/* Overall Progress Bar */}
        <div className="mt-3 h-2 w-full rounded-full bg-gray-100">
          <div
            className="h-2 rounded-full bg-blue-600 transition-all animate-grow"
            style={{ width: `${(currentWeek / totalWeeks) * 100}%` }}
          />
        </div>
      </div>

      {/* Week Switcher */}
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={() => setCurrentWeek(Math.max(1, currentWeek - 1))}
            disabled={currentWeek <= 1}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-colors hover:bg-gray-50 disabled:opacity-40"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="text-base font-semibold text-gray-800">
            第 {currentWeek} 周 <span className="font-normal text-gray-400">/ 共 {totalWeeks} 周</span>
          </span>
          <button
            onClick={() => setCurrentWeek(Math.min(totalWeeks, currentWeek + 1))}
            disabled={currentWeek >= totalWeeks}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-colors hover:bg-gray-50 disabled:opacity-40"
          >
            <ChevronRight size={16} />
          </button>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500 sm:gap-3 sm:text-sm">
          <span>本周 <span className="font-medium text-gray-700">{totalCount}</span> 个任务</span>
          <span className="text-gray-300">|</span>
          <span>预计 <span className="font-medium text-gray-700">{totalHours.toFixed(1)}</span> 小时</span>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="mb-6 rounded-xl border border-gray-100 bg-white p-4 sm:p-6 card-hover">
        {/* Column Headers */}
        <div className="mb-3 hidden grid-cols-7 gap-2 md:grid">
          {dayNames.map((d) => (
            <div key={d} className="py-2 text-center text-xs font-semibold uppercase tracking-wide text-gray-400">
              {d}
            </div>
          ))}
        </div>
        {/* Day Cells - Desktop: 7 columns, Mobile: stacked list */}
        {isMobile ? (
          <div className="space-y-3">
            {tasksByDay.map((dayTasks, idx) => (
              <div
                key={idx}
                className={cn(
                  'rounded-lg border p-3',
                  idx === 3 ? 'border-2 border-blue-500 bg-white' : 'border-gray-100 bg-gray-50'
                )}
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-600">{dayNames[idx]}</span>
                  {idx === 3 && (
                    <span className="rounded-full bg-blue-100 px-1.5 py-0.5 text-[10px] font-medium text-blue-600">今天</span>
                  )}
                </div>
                <div className="space-y-1">
                  {dayTasks.length === 0 && <span className="text-xs text-gray-300">无任务</span>}
                  {dayTasks.map((task) => (
                    <TaskCard key={task.id} task={task} onClick={() => navigate(`/task/${task.id}`)} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-7 gap-2">
            {tasksByDay.map((dayTasks, idx) => {
              const isToday = idx === 3
              return (
                <div
                  key={idx}
                  className={cn(
                    'min-h-[120px] rounded-lg border p-2',
                    isToday ? 'border-2 border-blue-500 bg-white ring-2 ring-blue-200' : 'border-gray-100 bg-gray-50'
                  )}
                >
                  {isToday ? (
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-xs font-bold text-blue-600">{idx + 1}</span>
                      <span className="rounded-full bg-blue-100 px-1.5 py-0.5 text-[10px] font-medium text-blue-600">今天</span>
                    </div>
                  ) : (
                    <span className="mb-1 block text-xs font-semibold text-gray-400">{idx + 1}</span>
                  )}
                  <div className="space-y-1">
                    {dayTasks.map((task) => (
                      <TaskCard key={task.id} task={task} onClick={() => navigate(`/task/${task.id}`)} />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Legend */}
        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-gray-100 pt-4 sm:gap-5">
          {Object.entries(taskTypeConfig).map(([key, cfg]) => (
            <div key={key} className="flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6'][['theory', 'practice', 'review', 'test'].indexOf(key)] }}
              />
              <span className="text-xs text-gray-500">{cfg.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly Summary Panel */}
      <div className="rounded-xl border border-gray-100 bg-white p-4 sm:p-6 card-hover">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-base font-semibold text-gray-800">本周学习概览</h3>
          <span className="text-xs text-gray-400">第 {currentWeek} 周</span>
        </div>

        {/* Stats Row */}
        <div className="mb-5 grid grid-cols-3 gap-3 sm:gap-4">
          <div className="rounded-lg bg-gray-50 p-3 sm:p-4 transition-all hover:shadow-sm hover:bg-gray-100/50">
            <div className="mb-2 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-blue-500" />
              <span className="text-xs text-gray-500">任务完成</span>
            </div>
            <p className="text-xl font-bold text-gray-800 sm:text-2xl">
              {completedCount}<span className="text-sm font-normal text-gray-400"> / {totalCount}</span>
            </p>
          </div>
          <div className="rounded-lg bg-gray-50 p-3 sm:p-4 transition-all hover:shadow-sm hover:bg-gray-100/50">
            <div className="mb-2 flex items-center gap-2">
              <Clock className="h-4 w-4 text-violet-500" />
              <span className="text-xs text-gray-500">累计学时</span>
            </div>
            <p className="text-xl font-bold text-gray-800 sm:text-2xl">
              {completedHours.toFixed(1)}<span className="text-sm font-normal text-gray-400">h / {totalHours.toFixed(1)}h</span>
            </p>
          </div>
          <div className="rounded-lg bg-gray-50 p-3 sm:p-4 transition-all hover:shadow-sm hover:bg-gray-100/50">
            <div className="mb-2 flex items-center gap-2">
              <Flame className="h-4 w-4 text-amber-500" />
              <span className="text-xs text-gray-500">连续学习</span>
            </div>
            <p className="text-xl font-bold text-gray-800 sm:text-2xl">
              12<span className="text-sm font-normal text-gray-400"> 天</span>
            </p>
          </div>
        </div>

        {/* Focus Area & Progress */}
        <div className="flex items-center justify-between rounded-lg border border-blue-100 bg-blue-50 p-3 sm:p-4 transition-all hover:shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100">
              <Target className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <p className="mb-0.5 text-xs text-blue-400">本周重点</p>
              <p className="text-sm font-semibold text-gray-800">完成矩阵运算章节练习</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-blue-600">{weekProgress.toFixed(1)}%</p>
            <p className="text-xs text-gray-400">周进度</p>
          </div>
        </div>
        <div className="mt-3 h-2 w-full rounded-full bg-gray-100">
          <div
            className="h-2 rounded-full bg-blue-600 transition-all animate-grow"
            style={{ width: `${weekProgress}%` }}
          />
        </div>
      </div>
    </div>
  )
}

function TaskCard({ task, onClick }: { task: Task; onClick: () => void }) {
  const colorMap: Record<string, string> = {
    theory: 'bg-blue-50 text-blue-700 border-blue-400',
    practice: 'bg-emerald-50 text-emerald-700 border-emerald-400',
    review: 'bg-orange-50 text-orange-700 border-orange-400',
    test: 'bg-violet-50 text-violet-700 border-violet-400',
  }
  const isToday = task.dayOfWeek === 4
  const todayStyle = isToday
    ? {
        theory: 'bg-blue-100 text-blue-800 border-blue-500',
        practice: 'bg-emerald-100 text-emerald-800 border-emerald-500',
        review: 'bg-orange-100 text-orange-800 border-orange-500',
        test: 'bg-violet-100 text-violet-800 border-violet-500',
      }[task.type]
    : colorMap[task.type]

  return (
    <button
      onClick={onClick}
      className={cn(
        'block w-full cursor-pointer rounded-md border-l-2 px-2 py-1 text-left text-xs transition-all hover:opacity-80 active:scale-[0.97]',
        todayStyle,
        task.status === 'completed' && 'opacity-60 line-through'
      )}
    >
      {task.title} {Math.floor(task.duration)}min
    </button>
  )
}
