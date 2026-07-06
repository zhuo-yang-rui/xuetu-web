export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ')
}

// 分钟转小时显示
export function minutesToHours(minutes: number): string {
  const hours = minutes / 60
  return hours % 1 === 0 ? `${hours}h` : `${hours.toFixed(1)}h`
}

// 格式化日期
export function formatDate(date: string): string {
  const d = new Date(date)
  return `${d.getMonth() + 1}月${d.getDate()}日`
}
