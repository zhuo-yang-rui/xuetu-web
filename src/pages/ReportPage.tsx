import { useState } from 'react'
import { AlertTriangle, AlertCircle, Info, ArrowRight } from 'lucide-react'
import {
  reportStats, heatmapData, stageProgress, weaknessData,
} from '@/data/mockData'
import type { WeaknessItem } from '@/types'
import { cn } from '@/lib/utils'

const rangeOptions: { label: string; value: 'week' | 'month' | 'quarter' | 'all' }[] = [
  { label: '本周', value: 'week' },
  { label: '本月', value: 'month' },
  { label: '本季度', value: 'quarter' },
  { label: '全部', value: 'all' },
]

// 热力图颜色等级（0-4）
const heatmapColors = ['#FFFFFF', '#DBEAFE', '#BFDBFE', '#93C5FD', '#2563EB']

// 热力图布局常量
const CELL_SIZE = 14
const CELL_GAP = 4
const CELL_STEP = CELL_SIZE + CELL_GAP
const LEFT_PADDING = 30
const TOP_PADDING = 4

// 阶段进度条颜色映射
const stageColorMap: Record<string, string> = {
  emerald: 'bg-emerald-500',
  blue: 'bg-blue-600',
  gray: 'bg-gray-400',
}
const stageTextMap: Record<string, string> = {
  emerald: 'text-emerald-600',
  blue: 'text-blue-600',
  gray: 'text-gray-400',
}

// 薄弱点等级配置
const weaknessLevelConfig: Record<
  WeaknessItem['level'],
  { border: string; bg: string; iconBg: string; iconColor: string; Icon: typeof AlertTriangle }
> = {
  high: {
    border: 'border-red-100', bg: 'bg-red-50',
    iconBg: 'bg-red-100', iconColor: 'text-red-600', Icon: AlertTriangle,
  },
  mid: {
    border: 'border-amber-100', bg: 'bg-amber-50',
    iconBg: 'bg-amber-100', iconColor: 'text-amber-600', Icon: AlertCircle,
  },
  low: {
    border: 'border-gray-100', bg: '',
    iconBg: 'bg-gray-100', iconColor: 'text-gray-600', Icon: Info,
  },
}

export function ReportPage() {
  const [range, setRange] = useState<'week' | 'month' | 'quarter' | 'all'>('month')

  // 热力图 SVG 尺寸计算
  const heatmapWidth = LEFT_PADDING + 12 * CELL_STEP + 80 // 右侧留 legend 空间
  const heatmapHeight = 7 * CELL_STEP + TOP_PADDING

  return (
    <div className="p-4 sm:p-6 md:p-8">
      {/* Page Title + Time Range Selector */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-900">学习报告</h1>
        <div className="flex items-center gap-1 rounded-lg bg-gray-100 p-1">
          {rangeOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setRange(opt.value)}
              className={cn(
                'rounded-md px-3 py-2 text-sm font-medium transition-all sm:px-4 min-h-[44px] active:scale-95',
                range === opt.value
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 4 Stat Summary Cards */}
      <div className="mb-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {reportStats.map((stat) => (
          <div key={stat.label} className="card-hover rounded-xl border border-gray-100 bg-white p-4 sm:p-6">
            <div className="mb-1 text-sm text-gray-500">{stat.label}</div>
            <div className="text-xl font-bold text-gray-900 sm:text-2xl">{stat.value}</div>
            <div
              className={cn(
                'mt-1 text-xs',
                stat.trendType === 'up' ? 'text-emerald-500' : 'text-amber-500'
              )}
            >
              {stat.trend}
            </div>
          </div>
        ))}
      </div>

      {/* SVG Heatmap (GitHub-style) */}
      <div className="card-hover mb-6 rounded-xl border border-gray-100 bg-white p-4 sm:p-6">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">学习热力图</h2>
        <div className="relative overflow-x-auto scrollbar-thin">
          <svg
            viewBox={`0 0 ${heatmapWidth} ${heatmapHeight + 30}`}
            className="w-full min-w-[600px]"
          >
            {/* Day labels */}
            <text x="0" y={TOP_PADDING + 11} fontSize="11" fill="#9CA3AF">周一</text>
            <text x="0" y={TOP_PADDING + CELL_STEP + 11} fontSize="11" fill="#9CA3AF">周三</text>
            <text x="0" y={TOP_PADDING + CELL_STEP * 3 + 11} fontSize="11" fill="#9CA3AF">周五</text>
            <text x="0" y={TOP_PADDING + CELL_STEP * 5 + 11} fontSize="11" fill="#9CA3AF">周日</text>

            {/* Heatmap cells */}
            {heatmapData.map((cell) => {
              const x = LEFT_PADDING + (cell.week - 1) * CELL_STEP
              const y = TOP_PADDING + (cell.dayOfWeek - 1) * CELL_STEP
              const fill = heatmapColors[cell.value]
              return (
                <rect
                  key={`${cell.week}-${cell.dayOfWeek}`}
                  x={x}
                  y={y}
                  width={CELL_SIZE}
                  height={CELL_SIZE}
                  rx={2}
                  fill={fill}
                  stroke={cell.value === 0 ? '#E5E7EB' : 'none'}
                  strokeWidth={1}
                >
                  <title>{`第${cell.week}周 周${['一', '二', '三', '四', '五', '六', '日'][cell.dayOfWeek - 1]}`}</title>
                </rect>
              )
            })}

            {/* Legend */}
            <text
              x={LEFT_PADDING}
              y={heatmapHeight + 22}
              fontSize="11"
              fill="#9CA3AF"
            >
              少
            </text>
            {heatmapColors.map((color, i) => (
              <rect
                key={i}
                x={LEFT_PADDING + 16 + i * (CELL_SIZE + 4)}
                y={heatmapHeight + 10}
                width={CELL_SIZE}
                height={CELL_SIZE}
                rx={2}
                fill={color}
                stroke={i === 0 ? '#E5E7EB' : 'none'}
                strokeWidth={1}
              />
            ))}
            <text
              x={LEFT_PADDING + 16 + heatmapColors.length * (CELL_SIZE + 4) + 4}
              y={heatmapHeight + 22}
              fontSize="11"
              fill="#9CA3AF"
            >
              多
            </text>
          </svg>
          <div className="pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-white to-transparent md:hidden" />
        </div>
      </div>

      {/* Stage Analysis Horizontal Bar Chart */}
      <div className="card-hover mb-6 rounded-xl border border-gray-100 bg-white p-4 sm:p-6">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">阶段完成率分析</h2>
        <div className="space-y-5">
          {stageProgress.map((stage) => (
            <div key={stage.stage}>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">{stage.stage}</span>
                <span className={cn('text-sm font-semibold', stageTextMap[stage.color])}>
                  {stage.rate}%
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-gray-100">
                <div
                  className={cn('h-full rounded-full transition-all animate-grow', stageColorMap[stage.color])}
                  style={{ width: `${stage.rate}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weakness Analysis Card */}
      <div className="card-hover rounded-xl border border-gray-100 bg-white p-4 sm:p-6">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">薄弱环节分析</h2>
        <div className="space-y-3">
          {weaknessData.map((w) => {
            const cfg = weaknessLevelConfig[w.level]
            const Icon = cfg.Icon
            return (
              <div
                key={w.id}
                className={cn(
                  'flex flex-col gap-3 p-4 rounded-lg border transition-all hover:shadow-sm hover:border-gray-200 sm:flex-row sm:items-center sm:justify-between',
                  cfg.border, cfg.bg
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn('flex h-8 w-8 items-center justify-center rounded-full', cfg.iconBg)}>
                    <Icon className={cn('h-4 w-4', cfg.iconColor)} />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-800">{w.topic}</div>
                    <div className="text-xs text-gray-500">
                      正确率 {w.accuracy}% | 练习 {w.practiceCount}次
                    </div>
                  </div>
                </div>
                <button className="btn-primary text-xs px-3 py-1.5 flex items-center justify-center gap-1 active:scale-95 transition-transform min-h-[44px]">
                  加强练习 <ArrowRight size={14} />
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
