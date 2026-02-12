// Demo User System Utilities

// Demo user data structure
const DEMO_USER_DATA = {
    user: {
        username: "DemoCommander",
        email: "demo@army.mil",
        rank: "Captain",
        bio: "Elite demo commander exploring the Digital Army system.",
        joinedDate: "2026-01-15"
    },
    xp: 320, // Captain tier (300-599)
    activeMission: {
        id: "desert-shield",
        name: "Desert Shield Protocol",
        difficulty: "High",
        location: "Sahara Outpost",
        rewardXP: 200,
        joinedAt: Date.now() - 3600000, // 1 hour ago
        status: "Active",
        progress: 45
    },
    completedMissions: [
        {
            id: "night-watch",
            name: "Operation Night Watch",
            difficulty: "Medium",
            rewardXP: 100,
            completedAt: Date.now() - 86400000, // 1 day ago
            status: "Completed"
        }
    ],
    achievements: ["first-mission", "veteran"]
}

/**
 * Load demo user data into localStorage
 */
export const loadDemoData = () => {
    // Set demo user
    localStorage.setItem('currentUser', JSON.stringify(DEMO_USER_DATA.user))

    // Set XP
    localStorage.setItem('userXP', DEMO_USER_DATA.xp.toString())

    // Set active mission
    localStorage.setItem('activeMission', JSON.stringify(DEMO_USER_DATA.activeMission))

    // Set completed missions
    localStorage.setItem('completedMissions', JSON.stringify(DEMO_USER_DATA.completedMissions))

    // Set achievements
    localStorage.setItem('achievementsUnlocked', JSON.stringify(DEMO_USER_DATA.achievements))

    // Set demo flag
    localStorage.setItem('isDemoUser', 'true')
}

/**
 * Reset demo data to defaults
 */
export const resetDemoData = () => {
    loadDemoData()
}

/**
 * Check if current user is demo user
 */
export const isDemoUser = () => {
    return localStorage.getItem('isDemoUser') === 'true'
}

/**
 * Get demo user data
 */
export const getDemoUserData = () => {
    return DEMO_USER_DATA
}

/**
 * Clear demo user flag (for logout)
 */
export const clearDemoFlag = () => {
    localStorage.removeItem('isDemoUser')
}
