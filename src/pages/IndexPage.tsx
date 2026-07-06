import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  BookOpen, TrendingUp, Heart, Briefcase, Star, Clock,
  Video, BookMarked, FileText, FolderGit2, Target, CheckCircle2,
  ArrowRight, ArrowLeft, AlertCircle, Loader2,
} from 'lucide-react'
import { useUserStore } from '@/store/useUserStore'
import type { GoalType, Level } from '@/types'
import { cn } from '@/lib/utils'

const goalTypeIcons: Record<string, typeof BookOpen> = {
  '考试备考': BookOpen,
  '技能提升': TrendingUp,
  '兴趣学习': Heart,
  '职业转型': Briefcase,
}

const levelStars: Record<string, number> = {
  '入门': 1, '初级': 2, '中级': 3, '高级': 4,
}

const preferenceIcons: Record<string, typeof Video> = {
  '视频学习': Video,
  '阅读理解': BookMarked,
  '习题练习': FileText,
  '项目实战': FolderGit2,
}

const goalTypes: GoalType[] = ['考试备考', '技能提升', '兴趣学习', '职业转型']

const levels: Level[] = ['入门', '初级', '中级', '高级']
const levelDesc: Record<string, string> = {
  '入门': '零基础开始',
  '初级': '了解基础知识',
  '中级': '能独立完成',
  '高级': '深入掌握',
}

const preferenceOptions = ['视频学习', '阅读理解', '习题练习', '项目实战']

export function IndexPage() {
  const navigate = useNavigate()
  const { user, setGoal, setGoalType, setLevel, setDailyHours, togglePreference } = useUserStore()

  const [step, setStep] = useState(1)
  const [goalText, setGoalText] = useState(user.goal)
  const [errors, setErrors] = useState<Record<number, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const totalSteps = 4

  const clearError = (s: number) =>
    setErrors((e) => { const n = { ...e }; delete n[s]; return n })

  const validateStep = (s: number): boolean => {
    if (s === 1 && !goalText.trim()) {
      setErrors((e) => ({ ...e, 1: '请输入你的学习目标' }))
      return false
    }
    if (s === 2 && !user.level) {
      setErrors((e) => ({ ...e, 2: '请选择当前水平' }))
      return false
    }
    if (s === 3 && user.preferences.length === 0) {
      setErrors((e) => ({ ...e, 3: '请至少选择一种学习偏好' }))
      return false
    }
    clearError(s)
    return true
  }

  const handleNext = () => {
    if (!validateStep(step)) return
    if (step < totalSteps) setStep(step + 1)
  }
  const handlePrev = () => {
    if (step > 1) setStep(step - 1)
    setErrors({})
  }
  const handleStepClick = (targetStep: number) => {
    if (targetStep < step) {
      setStep(targetStep)
      setErrors({})
    }
  }
  const handleSubmit = () => {
    if (!validateStep(step)) return
    setSubmitting(true)
    setTimeout(() => {
      if (goalText) setGoal(goalText)
      setShowSuccess(true)
      setSubmitting(false)
      setTimeout(() => navigate('/path'), 800)
    }, 600)
  }

  // 键盘交互：Enter 下一步 / Esc 上一步（仅在表单区域内）
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const form = document.getElementById('onboarding-form')
      if (!form || !form.contains(e.target as Node)) return
      if (e.key === 'Enter' && step < totalSteps) {
        e.preventDefault()
        handleNext()
      } else if (e.key === 'Escape' && step > 1) {
        e.preventDefault()
        handlePrev()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [step, goalText, user.level, user.preferences])

  // 导航栏滚动阴影
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // 滑块值转小时（1-12 → 0.5-6h）
  const sliderValue = Math.round(user.dailyHours * 2)
  const handleSlider = (val: number) => {
    setDailyHours(val * 0.5)
  }

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      {/* ===== Top Navigation Bar ===== */}
      <nav className={cn(
        'sticky top-0 z-50 border-b border-gray-100 backdrop-blur-md bg-white/80 transition-shadow duration-200',
        scrolled && 'shadow-sm'
      )}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <svg className="h-8 w-8 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c3 3 6 3 6 3s3 0 6-3v-5" />
            </svg>
            <span className="text-xl font-bold text-gray-800">学途规划师</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="rounded-lg border border-gray-200 bg-white px-5 py-2 text-sm font-medium text-gray-700 transition-all hover:bg-gray-50 active:scale-95">
              登录
            </button>
            <button
              onClick={() => document.getElementById('onboarding-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white transition-all hover:bg-blue-500 active:scale-95"
            >
              免费开始
            </button>
          </div>
        </div>
      </nav>

      {/* ===== Hero Section ===== */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <img
            src="/assets/hero-illustration.jpg"
            alt="学习插画"
            className="mx-auto mb-8 w-full max-w-2xl rounded-2xl shadow-sm"
          />
          <h1 className="mb-4 text-3xl font-bold text-gray-800 sm:text-4xl">制定你的专属学习路径</h1>
          <p className="mx-auto mb-8 max-w-2xl text-base text-gray-500 sm:text-lg">
            只需四步，获得量身定制的学习计划，高效达成学习目标
          </p>
          <button
            onClick={() => document.getElementById('onboarding-form')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-block rounded-lg bg-blue-600 px-8 py-3 text-lg font-medium text-white transition-all hover:bg-blue-500 active:scale-95"
          >
            开始规划
          </button>
        </div>
      </section>

      {/* ===== Three Step Cards ===== */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { title: '设定目标', desc: '输入你的学习目标和期望成果', icon: Target, action: () => document.getElementById('onboarding-form')?.scrollIntoView({ behavior: 'smooth' }) },
              { title: '生成路径', desc: '系统智能规划基础-进阶-冲刺三阶段', icon: TrendingUp, action: () => navigate('/path') },
              { title: '跟踪进度', desc: '每日打卡记录，实时查看学习数据', icon: CheckCircle2, action: () => navigate('/progress') },
            ].map((card) => {
              const Icon = card.icon
              return (
                <button
                  key={card.title}
                  type="button"
                  onClick={card.action}
                  className="card-hover cursor-pointer rounded-xl border border-gray-100 bg-white p-6 text-center transition-all hover:border-blue-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 active:scale-[0.97]"
                >
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50">
                    <Icon className="h-7 w-7 text-blue-600" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-gray-800">{card.title}</h3>
                  <p className="text-sm text-gray-500">{card.desc}</p>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* ===== Onboarding Form Section ===== */}
      <section id="onboarding-form" className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm sm:p-10">
            <h2 className="mb-2 text-center text-2xl font-bold text-gray-800">开始你的学习之旅</h2>
            <p className="mb-8 text-center text-gray-500">回答几个简单问题，获取专属学习路径</p>

            {/* Progress Indicator */}
            <div className="mb-10 flex items-center justify-center">
              <div className="flex items-center">
                {[1, 2, 3, 4].map((s) => {
                  const isCompleted = s < step
                  const isCurrent = s === step
                  const canClick = s < step
                  return (
                    <div key={s} className="flex items-center">
                      <button
                        type="button"
                        onClick={() => handleStepClick(s)}
                        disabled={!canClick}
                        className={cn(
                          'flex items-center rounded-full',
                          canClick ? 'cursor-pointer' : 'cursor-default'
                        )}
                      >
                        <div
                          className={cn(
                            'flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-all',
                            isCompleted && 'bg-blue-600 text-white hover:ring-2 hover:ring-blue-200',
                            isCurrent && 'bg-blue-600 text-white ring-4 ring-blue-100',
                            !isCompleted && !isCurrent && 'bg-gray-200 text-gray-400'
                          )}
                        >
                          {isCompleted ? <CheckCircle2 className="h-4 w-4" /> : s}
                        </div>
                        <span
                          className={cn(
                            'ml-2 hidden text-sm font-medium sm:inline',
                            (isCompleted || isCurrent) ? 'text-blue-600' : 'text-gray-400'
                          )}
                        >
                          {['学习目标', '当前水平', '学习条件', '确认标签'][s - 1]}
                        </span>
                      </button>
                      {s < 4 && (
                        <div
                          className={cn(
                            'mx-2 h-0.5 w-8 sm:mx-3 sm:w-12',
                            s < step ? 'bg-blue-600' : 'bg-gray-200'
                          )}
                        />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Step 1: 学习目标 */}
            {step === 1 && (
              <div className="fade-in">
                {errors[1] && (
                  <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-100 bg-red-50 px-4 py-2.5 text-sm text-red-600 fade-in">
                    <AlertCircle className="h-4 w-4" />
                    {errors[1]}
                  </div>
                )}
                <h3 className="mb-1 text-lg font-semibold text-gray-800">Step 1 / 4</h3>
                <p className="mb-6 text-sm text-gray-500">你的学习目标是什么？</p>
                <div className="mb-6">
                  <label className="mb-2 block text-sm font-medium text-gray-700">具体目标</label>
                  <input
                    type="text"
                    value={goalText}
                    onChange={(e) => { setGoalText(e.target.value); clearError(1) }}
                    placeholder="例如：考研备考、学习Python编程、提升英语水平..."
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm transition-colors focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="mb-3 block text-sm font-medium text-gray-700">快速选择目标类型</label>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {goalTypes.map((gt) => {
                      const Icon = goalTypeIcons[gt] ?? BookOpen
                      const selected = user.goalType === gt
                      return (
                        <button
                          key={gt}
                          type="button"
                          onClick={() => setGoalType(gt)}
                          className={cn(
                            'flex cursor-pointer flex-col items-center gap-2 rounded-xl border p-4 transition-all active:scale-[0.97]',
                            selected
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50'
                          )}
                        >
                          <Icon className={cn('h-8 w-8', selected ? 'text-blue-600' : 'text-blue-600')} strokeWidth={1.5} />
                          <span className="text-sm font-medium text-gray-700">{gt}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: 当前水平 */}
            {step === 2 && (
              <div className="fade-in">
                {errors[2] && (
                  <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-100 bg-red-50 px-4 py-2.5 text-sm text-red-600 fade-in">
                    <AlertCircle className="h-4 w-4" />
                    {errors[2]}
                  </div>
                )}
                <h3 className="mb-1 text-lg font-semibold text-gray-800">Step 2 / 4</h3>
                <p className="mb-6 text-sm text-gray-500">选择你当前的技能水平</p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {levels.map((lv) => {
                    const selected = user.level === lv
                    return (
                      <button
                        key={lv}
                        type="button"
                        onClick={() => { setLevel(lv); clearError(2) }}
                        className={cn(
                          'flex cursor-pointer flex-col items-center gap-2 rounded-xl border p-5 transition-all active:scale-[0.97]',
                          selected
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50'
                        )}
                      >
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4].map((i) => (
                            <Star
                              key={i}
                              className={cn(
                                'h-5 w-5',
                                i <= levelStars[lv]
                                  ? (selected ? 'fill-blue-500 text-blue-500' : 'fill-gray-300 text-gray-300')
                                  : 'text-gray-200'
                              )}
                              strokeWidth={1.5}
                            />
                          ))}
                        </div>
                        <span className={cn('text-sm font-medium', selected ? 'text-blue-700' : 'text-gray-700')}>{lv}</span>
                        <span className="text-xs text-gray-400">{levelDesc[lv]}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Step 3: 学习条件 */}
            {step === 3 && (
              <div className="fade-in">
                {errors[3] && (
                  <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-100 bg-red-50 px-4 py-2.5 text-sm text-red-600 fade-in">
                    <AlertCircle className="h-4 w-4" />
                    {errors[3]}
                  </div>
                )}
                <h3 className="mb-1 text-lg font-semibold text-gray-800">Step 3 / 4</h3>
                <p className="mb-6 text-sm text-gray-500">设置你的学习条件</p>
                <div className="mb-8">
                  <label className="mb-3 block text-sm font-medium text-gray-700">每天可投入的学习时间</label>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-500">0.5h</span>
                    <input
                      type="range"
                      min={1}
                      max={12}
                      value={sliderValue}
                      step={1}
                      onChange={(e) => handleSlider(Number(e.target.value))}
                      className="h-2 flex-1 cursor-pointer"
                    />
                    <span className="text-sm text-gray-500">6h</span>
                  </div>
                  <div className="mt-2 text-center">
                    <span className="inline-block rounded-full bg-blue-50 px-4 py-1 text-sm font-semibold text-blue-600">
                      每天 {user.dailyHours} 小时
                    </span>
                  </div>
                  <div className="mt-1 flex justify-between px-1 text-xs text-gray-400">
                    <span>0.5h</span>
                    <span>2h</span>
                    <span>4h</span>
                    <span>6h</span>
                  </div>
                </div>
                <div>
                  <label className="mb-3 block text-sm font-medium text-gray-700">偏好的学习方式（可多选）</label>
                  <div className="flex flex-wrap gap-3">
                    {preferenceOptions.map((pref) => {
                      const Icon = preferenceIcons[pref] ?? Video
                      const selected = user.preferences.includes(pref)
                      return (
                        <button
                          key={pref}
                          type="button"
                          onClick={() => { togglePreference(pref); clearError(3) }}
                          className={cn(
                            'flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-sm transition-all active:scale-[0.97]',
                            selected
                              ? 'border-blue-500 bg-blue-50 text-blue-600'
                              : 'border-gray-200 text-gray-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600'
                          )}
                        >
                          <Icon className="h-4 w-4" />
                          {pref}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: 确认标签 */}
            {step === 4 && (
              <div className="fade-in">
                <h3 className="mb-1 text-lg font-semibold text-gray-800">Step 4 / 4</h3>
                <p className="mb-6 text-sm text-gray-500">确认你的学习配置</p>
                <div className="mb-6 rounded-xl bg-gray-50 p-6">
                  <div className="flex flex-wrap gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
                      <Target className="h-4 w-4" />
                      <span>目标: {goalText || user.goalType || '未设定'}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
                      <Star className="h-4 w-4" />
                      <span>水平: {user.level || '未选择'}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
                      <Clock className="h-4 w-4" />
                      <span>节奏: 每天{user.dailyHours}小时</span>
                    </span>
                    {user.preferences.length > 0 && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
                        <Heart className="h-4 w-4" />
                        <span>偏好: {user.preferences.join('、')}</span>
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-center text-sm text-gray-500">确认以上信息无误后，点击下方按钮生成学习路径</p>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-6">
              <button
                type="button"
                onClick={handlePrev}
                className={cn(
                  'rounded-lg border border-gray-200 bg-white px-6 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-50',
                  step === 1 && 'hidden'
                )}
              >
                <span className="flex items-center gap-1">
                  <ArrowLeft className="h-4 w-4" /> 上一步
                </span>
              </button>
              <div className="flex-1" />
              <button
                type="button"
                onClick={handleNext}
                className={cn(
                  'rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-500',
                  step === totalSteps && 'hidden'
                )}
              >
                <span className="flex items-center gap-1">
                  下一步 <ArrowRight className="h-4 w-4" />
                </span>
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className={cn(
                  'flex items-center gap-2 rounded-lg bg-blue-600 px-8 py-3 text-lg font-medium text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-70',
                  step !== totalSteps && 'hidden'
                )}
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    生成中...
                  </>
                ) : showSuccess ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    生成成功
                  </>
                ) : (
                  '生成我的学习路径'
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Trust Section ===== */}
      <section className="border-t border-gray-100 bg-gray-50 py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-3">
            <div>
              <div className="mb-1 text-3xl font-bold text-blue-600">10,000+</div>
              <div className="text-sm text-gray-500">学习者正在使用</div>
            </div>
            <div>
              <div className="mb-1 text-3xl font-bold text-blue-600">95%</div>
              <div className="text-sm text-gray-500">用户满意度</div>
            </div>
            <div>
              <div className="mb-1 text-3xl font-bold text-blue-600">50+</div>
              <div className="text-sm text-gray-500">精选学习路径</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
