import { create } from 'zustand'
import type { UserProfile, GoalType, Level } from '@/types'
import { defaultUser } from '@/data/mockData'

interface UserState {
  user: UserProfile
  setGoal: (goal: string) => void
  setGoalType: (goalType: GoalType) => void
  setLevel: (level: Level) => void
  setDailyHours: (hours: number) => void
  togglePreference: (pref: string) => void
  updateUser: (partial: Partial<UserProfile>) => void
  updateSettings: (partial: Partial<UserProfile['settings']>) => void
}

export const useUserStore = create<UserState>((set) => ({
  user: defaultUser,
  setGoal: (goal) => set((state) => ({ user: { ...state.user, goal } })),
  setGoalType: (goalType) => set((state) => ({ user: { ...state.user, goalType } })),
  setLevel: (level) => set((state) => ({ user: { ...state.user, level } })),
  setDailyHours: (dailyHours) => set((state) => ({ user: { ...state.user, dailyHours } })),
  togglePreference: (pref) =>
    set((state) => {
      const prefs = state.user.preferences
      const has = prefs.includes(pref)
      return {
        user: {
          ...state.user,
          preferences: has ? prefs.filter((p) => p !== pref) : [...prefs, pref],
        },
      }
    }),
  updateUser: (partial) => set((state) => ({ user: { ...state.user, ...partial } })),
  updateSettings: (partial) =>
    set((state) => ({
      user: { ...state.user, settings: { ...state.user.settings, ...partial } },
    })),
}))
