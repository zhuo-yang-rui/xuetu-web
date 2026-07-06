import { create } from 'zustand'
import type { Task } from '@/types'
import { weeklyTasks, stages } from '@/data/mockData'

interface PathState {
  stages: typeof stages
  currentWeek: number
  totalWeeks: number
  tasks: Task[]
  setCurrentWeek: (week: number) => void
  toggleSubtask: (taskId: string, subtaskId: string) => void
  completeTask: (taskId: string) => void
  getTaskById: (id: string) => Task | undefined
}

export const usePathStore = create<PathState>((set, get) => ({
  stages,
  currentWeek: 5,
  totalWeeks: 12,
  tasks: weeklyTasks[5].tasks,
  setCurrentWeek: (week) => set({ currentWeek: week }),
  toggleSubtask: (taskId, subtaskId) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === taskId
          ? {
              ...t,
              subtasks: t.subtasks.map((s) =>
                s.id === subtaskId ? { ...s, completed: !s.completed } : s
              ),
            }
          : t
      ),
    })),
  completeTask: (taskId) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === taskId
          ? { ...t, status: 'completed', subtasks: t.subtasks.map((s) => ({ ...s, completed: true })) }
          : t
      ),
    })),
  getTaskById: (id) => get().tasks.find((t) => t.id === id),
}))
