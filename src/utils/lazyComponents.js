import { lazy } from 'react'

// Lazy load heavy animation components for better performance
// These components will only be loaded when needed

export const LottiePreloader = lazy(() => import('../components/LottiePreloader'))
export const RiveAICommander = lazy(() => import('../components/RiveAICommander'))
export const MissionSuccessAnimation = lazy(() => import('../components/MissionSuccessAnimation'))
export const AchievementUnlock = lazy(() => import('../components/AchievementUnlock'))
