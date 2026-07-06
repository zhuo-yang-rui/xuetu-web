import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Clock, Flame, FileText, CheckCircle2, X, ArrowRight,
} from 'lucide-react'
import {
  weeklyLineData, monthlyLineData, completionBarData,
  recentCheckins, nextStepSuggestions,
} from '@/data/mockData'
import type { ChartPoint } from '@/types'
import { cn } from '@/lib/utils'

const priorityConfig: Record<string, { label: string; color: string; bg: string }> = {
  high: { label: '高优', color: 'text-red-700', bg: 'bg-red-100' },
  mid: { label: '中优', color: 'text-amber-700', bg: 'bg-amber-100' },
  low: { label: '低优', color: 'text-gray-600', bg: 'bg-gray-100' },
}

export function ProgressPage() {
  const navigate = useNavigate()
  const [chartMode, setChartMode] = useState<'week' | 'month'>('week')
  const [hoverPoint, setHoverPoint] = useState<number | null>(null)

  const lineData: ChartPoint[] = chartMode === 'week' ? weeklyLineData : monthlyLineData
  const maxHours = Math.max(...lineData.flatMap((d) => [d.planned, d.actual])) * 1.2

  // 折线图坐标计算
  const chartWidth = 540
  const chartHeight = 200
  const padding = { top: 20, right: 20, bottom: 30, left: 40 }
  const innerW = chartWidth - padding.left - padding.right
  const innerH = chartHeight - padding.top - padding.bottom
  const stepX = innerW / (lineData.length - 1)
  const scaleY = (v: number) => padding.top + innerH - (v / maxHours) * innerH

  const plannedPath = lineData.map((d, i) => `${i === 0 ? 'M' : 'L'} ${padding.left + i * stepX} ${scaleY(d.planned)}`).join(' ')
  const actualPath = lineData.map((d, i) => `${i === 0 ? 'M' : 'L'} ${padding.left + i * stepX} ${scaleY(d.actual)}`).join(' ')

  return (
    <div className="p-4 sm:p-6 md:p-8">
      {/* Page Title */}
      <h1 className="mb-6 text-2xl font-bold text-gray-900">进度看板</h1>

      {/* 4 Stat Cards */}
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {/* Card 1: Progress Ring */}
        <div className="card-hover flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-4 sm:p-6">
          <ProgressRing value={68} />
          <div>
            <div className="text-sm text-gray-500">总完成率</div>
            <div className="text-xl font-bold text-gray-900 sm:text-2xl">68%</div>
          </div>
        </div>
        {/* Card 2: Study Hours */}
        <div className="card-hover rounded-xl border border-gray-100 bg-white p-4 sm:p-6">
          <div className="mb-2 flex items-center gap-2">
            <Clock className="h-5 w-5 text-blue-600" />
            <span className="text-sm text-gray-500">累计学时</span>
          </div>
          <div className="text-xl font-bold text-gray-900 sm:text-2xl">
            45.5<span className="ml-1 text-sm font-normal text-gray-400 sm:text-base">小时</span>
          </div>
        </div>
        {/* Card 3: Streak */}
        <div className="card-hover rounded-xl border border-gray-100 bg-white p-4 sm:p-6">
          <div className="mb-2 flex items-center gap-2">
            <Flame className="h-5 w-5 text-amber-500" />
            <span className="text-sm text-gray-500">连续打卡</span>
          </div>
          <div className="text-xl font-bold text-gray-900 sm:text-2xl">
            12<span className="ml-1 text-sm font-normal text-gray-400 sm:text-base">天</span>
          </div>
        </div>
        {/* Card 4: Remaining */}
        <div className="card-hover rounded-xl border border-gray-100 bg-white p-4 sm:p-6">
          <div className="mb-2 flex items-center gap-2">
            <FileText className="h-5 w-5 text-gray-500" />
            <span className="text-sm text-gray-500">剩余任务</span>
          </div>
          <div className="text-xl font-bold text-gray-900 sm:text-2xl">
            23<span className="ml-1 text-sm font-normal text-gray-400 sm:text-base">个</span>
          </div>
        </div>
      </div>

      {/* Line Chart with Toggle */}
      <div className="card-hover mb-6 rounded-xl border border-gray-100 bg-white p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">学习时长趋势</h2>
          <div className="flex items-center gap-1 rounded-lg bg-gray-100 p-1">
            <button
              onClick={() => setChartMode('week')}
              className={cn(
                'rounded-md px-3 py-1.5 text-sm font-medium transition-all',
                chartMode === 'week' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              )}
            >
              周
            </button>
            <button
              onClick={() => setChartMode('month')}
              className={cn(
                'rounded-md px-3 py-1.5 text-sm font-medium transition-all',
                chartMode === 'month' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              )}
            >
              月
            </button>
          </div>
        </div>
        <div className="mb-3 flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span className="inline-block h-0.5 w-4 border-b-2 border-dashed border-gray-400" />
            计划学时
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span className="inline-block h-0.5 w-4 bg-blue-600" />
            实际学时
          </div>
        </div>
        {/* SVG Chart */}
        <div className="w-full overflow-x-auto">
          <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full" style={{ minWidth: 480 }}>
            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((r) => (
              <line
                key={r}
                x1={padding.left}
                y1={padding.top + innerH * r}
                x2={chartWidth - padding.right}
                y2={padding.top + innerH * r}
                stroke={r === 1 ? '#E5E7EB' : '#F3F4F6'}
                strokeWidth={1}
              />
            ))}
            {/* Y-axis labels */}
            {[0, 0.25, 0.5, 0.75, 1].map((r) => {
              const val = (maxHours * (1 - r)).toFixed(0)
              return (
                <text key={r} x={padding.left - 8} y={padding.top + innerH * r + 4} textAnchor="end" fontSize="11" fill="#9CA3AF">
                  {val}h
                </text>
              )
            })}
            {/* X-axis labels */}
            {lineData.map((d, i) => (
              <text
                key={i}
                x={padding.left + i * stepX}
                y={chartHeight - 8}
                textAnchor="middle"
                fontSize="11"
                fill="#9CA3AF"
              >
                {d.label}
              </text>
            ))}
            {/* Planned line (dashed) */}
            <path d={plannedPath} fill="none" stroke="#9CA3AF" strokeWidth="2" strokeDasharray="6 4" />
            {/* Actual line (solid) */}
            <path d={actualPath} fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
            {/* Data points */}
            {lineData.map((d, i) => (
              <g key={i}>
                <circle
                  cx={padding.left + i * stepX}
                  cy={scaleY(d.actual)}
                  r={hoverPoint === i ? 6 : 4}
                  fill="#2563EB"
                  stroke="white"
                  strokeWidth="2"
                  className="cursor-pointer transition-all duration-150"
                  onMouseEnter={() => setHoverPoint(i)}
                  onMouseLeave={() => setHoverPoint(null)}
                />
                {hoverPoint === i && (
                  <g>
                    <rect
                      x={padding.left + i * stepX - 30}
                      y={scaleY(d.actual) - 28}
                      width={60}
                      height={22}
                      rx={4}
                      fill="#1F2937"
                    />
                    <text
                      x={padding.left + i * stepX}
                      y={scaleY(d.actual) - 13}
                      textAnchor="middle"
                      fontSize="11"
                      fill="white"
                      fontWeight="500"
                    >
                      {d.actual}h
                    </text>
                  </g>
                )}
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Two Column: Completion Trend + Next Steps */}
      <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left: Bar Chart */}
        <div className="card-hover rounded-xl border border-gray-100 bg-white p-4 sm:p-6">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">完成率趋势</h2>
          <div className="flex h-48 items-end gap-3 px-2 sm:gap-4">
            {completionBarData.map((bar) => (
              <div key={bar.label} className="flex flex-1 flex-col items-center gap-2">
                <div className="text-xs font-medium text-gray-500">{bar.value}%</div>
                <div
                  className={cn(
                    'w-full cursor-pointer rounded-t-md transition-opacity hover:opacity-80',
                    bar.highlight ? 'bg-blue-500' : 'bg-blue-600'
                  )}
                  style={{ height: `${(bar.value / 100) * 160}px` }}
                />
                <div className="text-xs text-gray-500">{bar.label}</div>
              </div>
            ))}
          </div>
        </div>
        {/* Right: Next Steps */}
        <div className="card-hover rounded-xl border border-gray-100 bg-white p-4 sm:p-6">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">下一步建议</h2>
          <div className="space-y-3">
            {nextStepSuggestions.map((s) => {
              const prio = priorityConfig[s.priority]
              return (
                <div
                  key={s.id}
                  className="flex items-center justify-between rounded-lg border border-gray-100 p-3 transition-all hover:border-blue-200 hover:shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className={cn('rounded px-2 py-0.5 text-xs font-medium', prio.bg, prio.color)}>
                      {prio.label}
                    </span>
                    <div>
                      <div className="text-sm font-medium text-gray-800">{s.title}</div>
                      <div className="text-xs text-gray-400">{s.category} | 预计{s.duration}分钟</div>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate(`/task/${s.taskId}`)}
                    className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-500"
                  >
                    开始学习 <ArrowRight size={14} />
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Checkin Timeline */}
      <div className="card-hover rounded-xl border border-gray-100 bg-white p-4 sm:p-6">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">打卡记录（近7天）</h2>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-7 sm:gap-4">
          {recentCheckins.map((c) => (
            <div key={c.dayOfWeek} className="flex flex-col items-center gap-2 rounded-lg bg-gray-50 p-3 transition-transform hover:scale-105">
              <span className="text-xs text-gray-400">{c.dayName}</span>
              <div
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200',
                  c.status === 'completed' && 'bg-emerald-100',
                  c.status === 'partial' && 'bg-amber-100',
                  c.status === 'missed' && 'bg-red-100'
                )}
              >
                {c.status === 'completed' && <CheckCircle2 className="h-4 w-4 text-emerald-600" strokeWidth={2.5} />}
                {c.status === 'partial' && <Clock className="h-4 w-4 text-amber-600" strokeWidth={2.5} />}
                {c.status === 'missed' && <X className="h-4 w-4 text-red-600" strokeWidth={2.5} />}
              </div>
              <span
                className={cn(
                  'text-xs font-medium',
                  c.status === 'completed' && 'text-emerald-600',
                  c.status === 'partial' && 'text-amber-600',
                  c.status === 'missed' && 'text-red-600'
                )}
              >
                {c.status === 'completed' ? '已完成' : c.status === 'partial' ? '部分' : '未打卡'}
              </span>
              <span className="text-xs text-gray-400">{c.hours}h</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProgressRing({ value }: { value: number }) {
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 100)
    return () => clearTimeout(t)
  }, [])

  const size = 80
  const stroke = 6
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const progressPercent = value
  const offset = animated ? circumference * (1 - progressPercent / 100) : circumference

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#F3F4F6" strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="#2563EB"
        strokeWidth={stroke}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        className="transition-[stroke-dashoffset] duration-700 ease-out"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text x={size / 2} y={size / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="#1F2937">
        {value}%
      </text>
    </svg>
  )
}
