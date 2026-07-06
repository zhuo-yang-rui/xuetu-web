import type {
  Task, Stage, WeekTasks, Resource, Checkin, ChartPoint, BarData,
  HeatmapCell, WeaknessItem, UserProfile
} from '@/types'

// ===== 用户画像（默认） =====
export const defaultUser: UserProfile = {
  name: '张同学',
  role: '学生',
  avatar: '/assets/user-avatar.jpg',
  goal: '考研数学一 130分以上',
  goalType: '考试备考',
  level: '中级',
  dailyHours: 2,
  preferences: ['视频教程', '练习做题'],
  settings: {
    dailyReminder: true,
    weeklyReport: true,
    checkinReminder: false,
    theme: 'light',
    language: '简体中文',
  },
}

// ===== 学习阶段 =====
export const stages: Stage[] = [
  { id: 'basic', name: '基础', weekRange: '1-4周', completed: true, current: false },
  { id: 'advanced', name: '进阶', weekRange: '5-8周', completed: false, current: true },
  { id: 'sprint', name: '冲刺', weekRange: '9-12周', completed: false, current: false },
]

// ===== 资源数据 =====
export const resources: Resource[] = [
  {
    id: 'r1', title: '线性代数精讲', type: 'course', level: 'mid', rating: 4.8,
    source: '慕课网', cover: '/assets/resource-cover-1.jpg',
    tags: ['线性代数', '矩阵', '基础'], favorite: true,
  },
  {
    id: 'r2', title: '高等数学习题精选', type: 'exercise', level: 'mid', rating: 4.6,
    source: '慕课网', cover: '/assets/resource-cover-2.jpg',
    tags: ['高等数学', '习题'], favorite: false,
  },
  {
    id: 'r3', title: '概率论入门视频', type: 'video', level: 'beginner', rating: 4.5,
    source: '慕课网', cover: '/assets/resource-cover-3.jpg',
    tags: ['概率论', '入门'], favorite: false,
  },
  {
    id: 'r4', title: '线性代数电子教材', type: 'ebook', level: 'senior', rating: 4.9,
    source: '慕课网', cover: '/assets/resource-cover-4.jpg',
    tags: ['线性代数', '电子书'], favorite: true,
  },
  {
    id: 'r5', title: '微积分系统课', type: 'course', level: 'mid', rating: 4.7,
    source: '慕课网', cover: '/assets/resource-cover-5.jpg',
    tags: ['微积分', '系统课'], favorite: false,
  },
  {
    id: 'r6', title: '考研数学真题集', type: 'exercise', level: 'mid', rating: 4.8,
    source: '慕课网', cover: '/assets/resource-cover-6.jpg',
    tags: ['考研', '真题'], favorite: false,
  },
]

// ===== 任务数据（第5周） =====
function buildWeek5Tasks(): Task[] {
  return [
    // 周一（已完成）
    { id: 't1', title: '线性代数基础', type: 'theory', status: 'completed', duration: 45, date: '2026-07-06', week: 5, dayOfWeek: 1, stage: 'advanced',
      subtasks: [
        { id: 's1', title: '回顾线性代数基本概念', completed: true, duration: 15 },
        { id: 's2', title: '完成基础练习题', completed: true, duration: 30 },
      ],
      resources: [resources[0]] },
    { id: 't2', title: '矩阵运算练习', type: 'practice', status: 'completed', duration: 30, date: '2026-07-06', week: 5, dayOfWeek: 1, stage: 'advanced',
      subtasks: [{ id: 's3', title: '2x2矩阵运算 10道', completed: true, duration: 30 }],
      resources: [resources[1]] },
    // 周二（已完成）
    { id: 't3', title: '矩阵定义与性质', type: 'theory', status: 'completed', duration: 40, date: '2026-07-07', week: 5, dayOfWeek: 2, stage: 'advanced',
      subtasks: [{ id: 's4', title: '阅读教材 + 笔记', completed: true, duration: 40 }],
      resources: [resources[3]] },
    { id: 't4', title: '向量复习', type: 'review', status: 'completed', duration: 20, date: '2026-07-07', week: 5, dayOfWeek: 2, stage: 'advanced',
      subtasks: [{ id: 's5', title: '向量运算复习', completed: true, duration: 20 }],
      resources: [] },
    // 周三（已完成）
    { id: 't5', title: '行列式理论', type: 'theory', status: 'completed', duration: 50, date: '2026-07-08', week: 5, dayOfWeek: 3, stage: 'advanced',
      subtasks: [{ id: 's6', title: '行列式性质学习', completed: true, duration: 50 }],
      resources: [resources[0]] },
    // 周四（今天，进行中）
    { id: 't6', title: '逆矩阵求解', type: 'theory', status: 'in-progress', duration: 45, date: '2026-07-09', week: 5, dayOfWeek: 4, stage: 'advanced',
      subtasks: [
        { id: 's7', title: '矩阵乘法基础概念回顾', completed: true, duration: 10 },
        { id: 's8', title: '2x2矩阵乘法练习（10道）', completed: true, duration: 10 },
        { id: 's9', title: '3x3矩阵乘法练习（8道）', completed: true, duration: 10 },
        { id: 's10', title: '矩阵转置与逆矩阵练习', completed: false, duration: 8 },
        { id: 's11', title: '综合应用题（5道）', completed: false, duration: 7 },
      ],
      resources: [resources[0], resources[1], resources[3]] },
    { id: 't7', title: '矩阵运算练习', type: 'practice', status: 'pending', duration: 30, date: '2026-07-09', week: 5, dayOfWeek: 4, stage: 'advanced',
      subtasks: [{ id: 's12', title: '专项练习 20道', completed: false, duration: 30 }],
      resources: [resources[1]] },
    // 周五（待完成）
    { id: 't8', title: '线性方程组', type: 'theory', status: 'pending', duration: 50, date: '2026-07-10', week: 5, dayOfWeek: 5, stage: 'advanced',
      subtasks: [{ id: 's13', title: '方程组求解方法', completed: false, duration: 50 }],
      resources: [resources[0]] },
    { id: 't9', title: '单元测试', type: 'test', status: 'pending', duration: 60, date: '2026-07-10', week: 5, dayOfWeek: 5, stage: 'advanced',
      subtasks: [{ id: 's14', title: '完成单元测试卷', completed: false, duration: 60 }],
      resources: [resources[5]] },
    // 周六（待完成）
    { id: 't10', title: '阶段复习', type: 'review', status: 'pending', duration: 40, date: '2026-07-11', week: 5, dayOfWeek: 6, stage: 'advanced',
      subtasks: [{ id: 's15', title: '本周知识点回顾', completed: false, duration: 40 }],
      resources: [] },
    { id: 't11', title: '综合练习', type: 'practice', status: 'pending', duration: 45, date: '2026-07-11', week: 5, dayOfWeek: 6, stage: 'advanced',
      subtasks: [{ id: 's16', title: '综合题 15道', completed: false, duration: 45 }],
      resources: [resources[1]] },
    // 周日（待完成）
    { id: 't12', title: '阶段测试', type: 'test', status: 'pending', duration: 90, date: '2026-07-12', week: 5, dayOfWeek: 7, stage: 'advanced',
      subtasks: [{ id: 's17', title: '完成阶段测试卷', completed: false, duration: 90 }],
      resources: [resources[5]] },
  ]
}

export const weeklyTasks: Record<number, WeekTasks> = {
  5: {
    week: 5,
    tasks: buildWeek5Tasks(),
    totalHours: 10,
    completedHours: 6.5,
    completedCount: 3,
    totalCount: 8,
  },
}

// ===== 打卡记录（近7天） =====
export const recentCheckins: Checkin[] = [
  { dayOfWeek: 1, dayName: '周一', status: 'completed', hours: 2.5 },
  { dayOfWeek: 2, dayName: '周二', status: 'completed', hours: 3.0 },
  { dayOfWeek: 3, dayName: '周三', status: 'partial', hours: 1.0 },
  { dayOfWeek: 4, dayName: '周四', status: 'completed', hours: 2.8 },
  { dayOfWeek: 5, dayName: '周五', status: 'completed', hours: 3.2 },
  { dayOfWeek: 6, dayName: '周六', status: 'missed', hours: 0 },
  { dayOfWeek: 7, dayName: '周日', status: 'completed', hours: 4.0 },
]

// ===== 折线图数据（周/月） =====
export const weeklyLineData: ChartPoint[] = [
  { label: '第1周', planned: 4, actual: 3.5 },
  { label: '第2周', planned: 5, actual: 4.2 },
  { label: '第3周', planned: 5.5, actual: 5.0 },
  { label: '第4周', planned: 6, actual: 5.8 },
  { label: '第5周', planned: 7, actual: 6.5 },
  { label: '第6周', planned: 7.5, actual: 7.2 },
]

export const monthlyLineData: ChartPoint[] = [
  { label: '1月', planned: 20, actual: 18 },
  { label: '2月', planned: 25, actual: 23 },
  { label: '3月', planned: 28, actual: 30 },
  { label: '4月', planned: 30, actual: 28 },
  { label: '5月', planned: 32, actual: 35 },
  { label: '6月', planned: 35, actual: 38 },
]

// ===== 完成率柱状图 =====
export const completionBarData: BarData[] = [
  { label: '第1周', value: 45 },
  { label: '第2周', value: 52 },
  { label: '第3周', value: 58 },
  { label: '第4周', value: 63 },
  { label: '第5周', value: 68, highlight: true },
]

// ===== 热力图数据（12周） =====
export const heatmapData: HeatmapCell[] = (() => {
  const data: HeatmapCell[] = []
  const levels = [0, 1, 2, 3, 4]
  for (let week = 1; week <= 12; week++) {
    for (let day = 1; day <= 7; day++) {
      // 模拟数据：周末学习强度更高
      const isWeekend = day >= 6
      const base = isWeekend ? 2 : 1
      const random = (week * 7 + day) % 3
      data.push({
        week,
        dayOfWeek: day,
        value: levels[(base + random) % 5],
      })
    }
  }
  return data
})()

// ===== 薄弱点分析 =====
export const weaknessData: WeaknessItem[] = [
  { id: 'w1', topic: '矩阵运算', accuracy: 52, practiceCount: 15, level: 'high' },
  { id: 'w2', topic: '特征值与特征向量', accuracy: 61, practiceCount: 10, level: 'mid' },
  { id: 'w3', topic: '多重积分', accuracy: 65, practiceCount: 8, level: 'mid' },
  { id: 'w4', topic: '概率分布', accuracy: 72, practiceCount: 12, level: 'low' },
]

// ===== 下一步建议 =====
export const nextStepSuggestions = [
  { id: 'n1', title: '矩阵逆运算复习', category: '线性代数', duration: 30, priority: 'high' as const, taskId: 't6' },
  { id: 'n2', title: '特征值与特征向量', category: '线性代数', duration: 45, priority: 'mid' as const, taskId: 't8' },
  { id: 'n3', title: '行列式基础练习', category: '线性代数', duration: 20, priority: 'low' as const, taskId: 't5' },
  { id: 'n4', title: '概率论专项测试', category: '概率统计', duration: 60, priority: 'mid' as const, taskId: 't9' },
]

// ===== 笔记数据 =====
export const notes = [
  { id: 'note1', tag: '矩阵运算', tagColor: 'blue', date: '2026-07-04', title: '矩阵乘法的核心要点', content: '矩阵乘法不满足交换律，A*B 不等于 B*A。但满足结合律 (AB)C = A(BC)。需要注意矩阵维度匹配...' },
  { id: 'note2', tag: '特征值', tagColor: 'emerald', date: '2026-07-02', title: '特征值求解步骤总结', content: '求解特征值：先构造特征方程 det(A - lambda I) = 0，展开行列式得到多项式方程，求解根即为特征值...' },
  { id: 'note3', tag: '行列式', tagColor: 'violet', date: '2026-06-28', title: '行列式性质速记', content: '行列式的性质：1. 转置不变 det(A^T) = det(A) 2. 交换两行变号 3. 某行乘k，行列式乘k...' },
]

// ===== 学习报告统计 =====
export const reportStats = [
  { label: '本月完成率', value: '72%', trend: '+4% 较上月', trendType: 'up' as const },
  { label: '本月学时', value: '38.5小时', trend: '+5.2h 较上月', trendType: 'up' as const },
  { label: '完成任务数', value: '47个', trend: '+8 较上月', trendType: 'up' as const },
  { label: '平均每日学时', value: '1.9小时', trend: '目标2.0h', trendType: 'warn' as const },
]

// ===== 阶段完成率 =====
export const stageProgress = [
  { stage: '基础阶段', rate: 92, color: 'emerald' as const },
  { stage: '进阶阶段', rate: 58, color: 'blue' as const },
  { stage: '冲刺阶段', rate: 15, color: 'gray' as const },
]

// ===== 目标类型配置 =====
export const goalTypeConfig = [
  { type: '考试备考', icon: 'book-open', desc: '考研、公考、证书' },
  { type: '技能提升', icon: 'trending-up', desc: '编程、设计、语言' },
  { type: '兴趣学习', icon: 'heart', desc: '音乐、绘画、阅读' },
  { type: '职业转型', icon: 'briefcase', desc: '跨行、转岗、晋升' },
] as const

// ===== 水平配置 =====
export const levelConfig = [
  { level: '入门', desc: '零基础开始' },
  { level: '初级', desc: '了解基础知识' },
  { level: '中级', desc: '能独立完成' },
  { level: '高级', desc: '深入掌握' },
] as const

// ===== 学习偏好 =====
export const preferenceOptions = [
  '视频教程', '阅读理解', '习题练习', '项目实战',
] as const

// ===== 资源类型标签配置 =====
export const resourceTypeConfig: Record<string, { label: string; color: string; bg: string }> = {
  course: { label: '课程', color: 'text-blue-700', bg: 'bg-blue-100' },
  exercise: { label: '习题', color: 'text-emerald-700', bg: 'bg-emerald-100' },
  ebook: { label: '电子书', color: 'text-amber-700', bg: 'bg-amber-100' },
  video: { label: '视频教程', color: 'text-violet-700', bg: 'bg-violet-100' },
}

export const resourceLevelConfig: Record<string, { label: string; color: string; bg: string }> = {
  beginner: { label: '入门', color: 'text-emerald-700', bg: 'bg-emerald-100' },
  junior: { label: '初级', color: 'text-blue-700', bg: 'bg-blue-100' },
  mid: { label: '中级', color: 'text-amber-700', bg: 'bg-amber-100' },
  senior: { label: '高级', color: 'text-red-700', bg: 'bg-red-100' },
}

// ===== 任务类型配置 =====
export const taskTypeConfig: Record<string, { label: string; color: string; bg: string; border: string }> = {
  theory: { label: '理论学习', color: 'text-blue-700', bg: 'bg-blue-50', border: 'border-blue-400' },
  practice: { label: '练习', color: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-400' },
  review: { label: '复习', color: 'text-orange-700', bg: 'bg-orange-50', border: 'border-orange-400' },
  test: { label: '测试', color: 'text-violet-700', bg: 'bg-violet-50', border: 'border-violet-400' },
}
