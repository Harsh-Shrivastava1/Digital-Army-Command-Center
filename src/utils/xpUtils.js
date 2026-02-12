// XP and Rank System Utilities

// Rank thresholds
const RANKS = [
    { name: 'Cadet', minXP: 0, maxXP: 99, color: 'text-gray-400' },
    { name: 'Lieutenant', minXP: 100, maxXP: 299, color: 'text-blue-400' },
    { name: 'Captain', minXP: 300, maxXP: 599, color: 'text-purple-400' },
    { name: 'Major', minXP: 600, maxXP: 999, color: 'text-orange-400' },
    { name: 'Commander', minXP: 1000, maxXP: Infinity, color: 'text-yellow-400' }
]

export const getUserXP = () => {
    const xp = localStorage.getItem('userXP')
    return xp ? parseInt(xp, 10) : 0
}

export const addXP = (amount) => {
    const currentXP = getUserXP()
    const newXP = currentXP + amount
    localStorage.setItem('userXP', newXP.toString())
    return newXP
}

export const getRank = (xp = null) => {
    const currentXP = xp !== null ? xp : getUserXP()

    for (let i = RANKS.length - 1; i >= 0; i--) {
        if (currentXP >= RANKS[i].minXP) {
            return RANKS[i]
        }
    }

    return RANKS[0] // Default to Cadet
}

export const getNextRank = (xp = null) => {
    const currentXP = xp !== null ? xp : getUserXP()
    const currentRank = getRank(currentXP)

    const currentIndex = RANKS.findIndex(r => r.name === currentRank.name)
    if (currentIndex < RANKS.length - 1) {
        return RANKS[currentIndex + 1]
    }

    return null // Already at max rank
}

export const getXPProgress = (xp = null) => {
    const currentXP = xp !== null ? xp : getUserXP()
    const currentRank = getRank(currentXP)
    const nextRank = getNextRank(currentXP)

    if (!nextRank) {
        return 100 // Max rank achieved
    }

    const xpInCurrentRank = currentXP - currentRank.minXP
    const xpNeededForNextRank = nextRank.minXP - currentRank.minXP

    return Math.floor((xpInCurrentRank / xpNeededForNextRank) * 100)
}

export const getXPToNextRank = (xp = null) => {
    const currentXP = xp !== null ? xp : getUserXP()
    const nextRank = getNextRank(currentXP)

    if (!nextRank) {
        return 0 // Already at max rank
    }

    return nextRank.minXP - currentXP
}

export const getAllRanks = () => {
    return RANKS
}
