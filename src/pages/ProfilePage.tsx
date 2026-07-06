import { useState } from 'react'
import { CheckCircle2, X, Check, Loader2 } from 'lucide-react'
import { useUserStore } from '@/store/useUserStore'
import type { Level } from '@/types'
import { cn } from '@/lib/utils'

const levels: { level: Level; desc: string }[] = [
  { level: '入门', desc: '零基础开始' },
  { level: '初级', desc: '了解基础知识' },
  { level: '中级', desc: '能独立完成' },
  { level: '高级', desc: '深入掌握' },
]

const profilePreferenceOptions = [
  '视频教程', '练习做题', '阅读电子书', '直播课程', '社区讨论', '笔记总结',
]

const themeOptions: { label: string; value: 'light' | 'dark' | 'system' }[] = [
  { label: '浅色', value: 'light' },
  { label: '深色', value: 'dark' },
  { label: '跟随系统', value: 'system' },
]

const languageOptions = ['简体中文', 'English', '日本語']

export function ProfilePage() {
  const {
    user, setGoal, setLevel, setDailyHours, togglePreference, updateSettings,
  } = useUserStore()
  const [showToast, setShowToast] = useState(false)
  const [saving, setSaving] = useState(false)
  const [editMode, setEditMode] = useState(true)

  const handleSave = () => {
    setSaving(true)
    setTimeout(() => {
      setEditMode(false)
      setShowToast(true)
      setSaving(false)
      setTimeout(() => setShowToast(false), 2000)
    }, 800)
  }

  return (
    <div className="relative p-4 sm:p-6 md:p-8">
      {/* Page Title */}
      <h1 className="mb-6 text-2xl font-bold text-gray-900">用户画像</h1>

      {/* Profile Overview Card */}
      <div className="mb-6 rounded-xl border border-gray-100 bg-white p-4 sm:p-6 card-hover">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
          <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-full ring-4 ring-blue-100">
            <img src={user.avatar} alt="用户头像" className="h-full w-full object-cover" />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <div className="mb-2 flex items-center justify-center gap-3 sm:justify-start">
              <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
              <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                {user.role}
              </span>
            </div>
            <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
              <span className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                目标:{user.goal}
              </span>
              <span className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                水平:{user.level}
              </span>
              <span className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                节奏:每天{user.dailyHours}小时
              </span>
              <span className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                偏好:{user.preferences.join('+')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Goal Settings Form */}
      <div className="mb-6 rounded-xl border border-gray-100 bg-white p-4 sm:p-6 card-hover">
        <h2 className="mb-5 text-lg font-semibold text-gray-900">学习目标设置</h2>
        <div className="space-y-6">
          {/* Learning Goal */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">学习目标</label>
            <input
              type="text"
              value={user.goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full min-h-[44px] rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-800 transition-colors focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Current Level Radio Cards */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">当前水平</label>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {levels.map((lv) => {
                const selected = user.level === lv.level
                return (
                  <button
                    key={lv.level}
                    type="button"
                    onClick={() => setLevel(lv.level)}
                    className={cn(
                      'relative flex cursor-pointer flex-col items-center rounded-xl border-2 p-4 transition-colors active:scale-[0.97] transition-transform min-h-[44px]',
                      selected
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300'
                    )}
                  >
                    <div className={cn('text-sm font-medium', selected ? 'text-blue-700' : 'text-gray-700')}>
                      {lv.level}
                    </div>
                    <div className={cn('mt-1 text-xs', selected ? 'text-blue-400' : 'text-gray-400')}>
                      {lv.desc}
                    </div>
                    {selected && (
                      <Check className="absolute right-2 top-2 h-4 w-4 text-blue-600" strokeWidth={2.5} />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Daily Study Time Slider */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">每日学习时长</label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min={0.5}
                max={8}
                step={0.5}
                value={user.dailyHours}
                onChange={(e) => setDailyHours(Number(e.target.value))}
                className="h-2 flex-1 cursor-pointer appearance-none rounded-full bg-gray-200"
              />
              <span className="w-16 text-center text-sm font-semibold text-blue-600">
                {user.dailyHours}小时
              </span>
            </div>
            <div className="mt-1 flex justify-between px-1 text-xs text-gray-400">
              <span>0.5h</span>
              <span>2h</span>
              <span>4h</span>
              <span>6h</span>
              <span>8h</span>
            </div>
          </div>

          {/* Learning Preferences Multi-select Tags */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">学习偏好</label>
            <div className="flex flex-wrap gap-2">
              {profilePreferenceOptions.map((pref) => {
                const selected = user.preferences.includes(pref)
                return (
                  <button
                    key={pref}
                    type="button"
                    onClick={() => togglePreference(pref)}
                    className={cn(
                      'cursor-pointer rounded-lg px-4 py-2.5 text-sm font-medium transition-colors min-h-[44px]',
                      selected
                        ? 'bg-blue-600 text-white'
                        : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                    )}
                  >
                    {pref}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* System Settings */}
      <div className={cn('mb-6 rounded-xl border border-gray-100 bg-white p-4 sm:p-6', !editMode && 'card-hover')}>
        <h2 className="mb-5 text-lg font-semibold text-gray-900">系统设置</h2>
        <div className="space-y-5">
          {/* Notification Toggles */}
          <ToggleRow
            title="每日学习提醒"
            desc="每天定时提醒你开始学习"
            checked={user.settings.dailyReminder}
            onChange={(v) => updateSettings({ dailyReminder: v })}
          />
          <ToggleRow
            title="周报推送"
            desc="每周一发送学习周报"
            checked={user.settings.weeklyReport}
            onChange={(v) => updateSettings({ weeklyReport: v })}
          />
          <ToggleRow
            title="打卡提醒"
            desc="提醒完成每日打卡"
            checked={user.settings.checkinReminder}
            onChange={(v) => updateSettings({ checkinReminder: v })}
          />

          {/* Theme Setting */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-sm font-medium text-gray-800">主题设置</div>
              <div className="text-xs text-gray-400">选择界面显示主题</div>
            </div>
            <div className="flex items-center gap-2">
              {themeOptions.map((opt) => {
                const selected = user.settings.theme === opt.value
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => updateSettings({ theme: opt.value })}
                    className={cn(
                      'cursor-pointer rounded-lg px-4 py-2.5 text-sm font-medium transition-colors min-h-[44px]',
                      selected
                        ? 'bg-blue-600 text-white'
                        : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                    )}
                  >
                    {opt.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Language Selector */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-sm font-medium text-gray-800">语言</div>
              <div className="text-xs text-gray-400">界面显示语言</div>
            </div>
            <select
              value={user.settings.language}
              onChange={(e) => updateSettings({ language: e.target.value })}
              className="cursor-pointer min-h-[44px] rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700 transition-colors focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {languageOptions.map((lang) => (
                <option key={lang} value={lang}>{lang}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={saving}
          className={cn(
            'flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-500 min-h-[44px]',
            saving && 'opacity-70 cursor-not-allowed'
          )}
        >
          {saving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>保存中...</span>
            </>
          ) : (
            '保存更改'
          )}
        </button>
      </div>

      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-3 text-sm text-white shadow-lg fade-in">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>保存成功</span>
          <button
            onClick={() => setShowToast(false)}
            className="ml-2 text-gray-400 hover:text-white"
            aria-label="关闭"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  )
}

function ToggleRow({
  title, desc, checked, onChange,
}: {
  title: string
  desc: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <div className="text-sm font-medium text-gray-800">{title}</div>
        <div className="text-xs text-gray-400">{desc}</div>
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className="relative inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center"
      >
        <span
          className={cn(
            'relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200',
            checked ? 'bg-blue-600' : 'bg-gray-200'
          )}
        >
          <span
            className={cn(
              'absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform duration-200 ease-in-out',
              checked && 'translate-x-5'
            )}
          />
        </span>
      </button>
    </div>
  )
}
