// Achievement System Utilities
import { getMissionCount } from './missionUtils'
import { getUserXP } from './xpUtils'

// Achievement definitions
const ACHIEVEMENTS = [
    {
        id: 'first-mission',
        name: 'First Mission',
        description: 'Complete your first mission',
        icon: '🎖️',
        requirement: () => getMissionCount() >= 1
    },
    {
        id: 'veteran',
        name: 'Veteran',
        description: 'Complete 3 missions',
        icon: '⭐',
        requirement: () => getMissionCount() >= 3
    },
    {
        id: 'elite',
        name: 'Elite',
        description: 'Earn 500 XP',
        icon: '💎',
        requirement: () => getUserXP() >= 500
    },
    {
        id: 'legendary',
        name: 'Legendary Commander',
        description: 'Earn 1000 XP',
        icon: '👑',
        requirement: () => getUserXP() >= 1000
    }
]

export const getUnlockedAchievements = () => {
    const unlocked = localStorage.getItem('achievementsUnlocked')
    return unlocked ? JSON.parse(unlocked) : []
}

export const unlockAchievement = (achievementId) => {
    const unlocked = getUnlockedAchievements()

    if (!unlocked.includes(achievementId)) {
        unlocked.push(achievementId)
        localStorage.setItem('achievementsUnlocked', JSON.stringify(unlocked))
        return true
    }

    return false
}

export const checkAchievements = () => {
    const newlyUnlocked = []

    ACHIEVEMENTS.forEach(achievement => {
        if (achievement.requirement()) {
            const wasUnlocked = unlockAchievement(achievement.id)
            if (wasUnlocked) {
                newlyUnlocked.push(achievement)
            }
        }
    })

    return newlyUnlocked
}

export const getAllAchievements = () => {
    return ACHIEVEMENTS
}

export const isAchievementUnlocked = (achievementId) => {
    const unlocked = getUnlockedAchievements()
    return unlocked.includes(achievementId)
}

export const getAchievementProgress = () => {
    const unlocked = getUnlockedAchievements()
    return {
        unlocked: unlocked.length,
        total: ACHIEVEMENTS.length,
        percentage: Math.floor((unlocked.length / ACHIEVEMENTS.length) * 100)
    }
}
