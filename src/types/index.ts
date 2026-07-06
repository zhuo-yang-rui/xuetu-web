// ===== 任务相关类型 =====
export type TaskType = 'theory' | 'practice' | 'review' | 'test'
export type TaskStatus = 'pending' | 'in-progress' | 'completed'
export type StageType = 'basic' | 'advanced' | 'sprint'

export interface Subtask {
  id: string
  title: string
  completed: boolean
  duration: number // 分钟
}

export interface Resource {
  id: string
  title: string
  type: 'course' | 'exercise' | 'ebook' | 'video'
  level: 'beginner' | 'junior' | 'mid' | 'senior'
  rating: number
  source: string
  cover?: string
  tags: string[]
  favorite: boolean
}

export interface Task {
  id: string
  title: string
  type: TaskType
  status: TaskStatus
  duration: number // 分钟
  date: string // YYYY-MM-DD
  week: number
  dayOfWeek: number // 1-7
  stage: StageType
  description?: string
  subtasks: Subtask[]
  resources: Resource[]
  notes?: string
}

export interface Stage {
  id: StageType
  name: string
  weekRange: string
  completed: boolean
  current: boolean
}

export interface WeekTasks {
  week: number
  tasks: Task[]
  totalHours: number
  completedHours: number
  completedCount: number
  totalCount: number
}

// ===== 打卡记录 =====
export type CheckinStatus = 'completed' | 'partial' | 'missed'

export interface Checkin {
  dayOfWeek: number
  dayName: string
  status: CheckinStatus
  hours: number
}

// ===== 用户画像 =====
export type GoalType = '考试备考' | '技能提升' | '兴趣学习' | '职业转型'
export type Level = '入门' | '初级' | '中级' | '高级'

export interface UserProfile {
  name: string
  role: string
  avatar: string
  goal: string
  goalType: GoalType | ''
  level: Level | ''
  dailyHours: number
  preferences: string[]
  settings: {
    dailyReminder: boolean
    weeklyReport: boolean
    checkinReminder: boolean
    theme: 'light' | 'dark' | 'system'
    language: string
  }
}

// ===== 图表数据 =====
export interface ChartPoint {
  label: string
  planned: number
  actual: number
}

export interface BarData {
  label: string
  value: number
  highlight?: boolean
}

// ===== 学习报告 =====
export interface HeatmapCell {
  week: number
  dayOfWeek: number
  value: number // 0-4 等级
}

export interface WeaknessItem {
  id: string
  topic: string
  accuracy: number
  practiceCount: number
  level: 'high' | 'mid' | 'low'
}
