// Mission Management Utilities

export const getActiveMission = () => {
    const mission = localStorage.getItem('activeMission')
    return mission ? JSON.parse(mission) : null
}

export const acceptMission = (mission) => {
    const activeMission = {
        id: mission.id,
        name: mission.name,
        difficulty: mission.difficulty,
        location: mission.location,
        rewardXP: mission.rewardXP,
        joinedAt: new Date().toISOString(),
        status: 'Active',
        progress: 0
    }
    localStorage.setItem('activeMission', JSON.stringify(activeMission))
    return activeMission
}

export const completeMission = () => {
    const activeMission = getActiveMission()
    if (!activeMission) return null

    // Get completed missions
    const completed = getCompletedMissions()

    // Add current mission to completed
    const completedMission = {
        ...activeMission,
        completedAt: new Date().toISOString(),
        status: 'Completed'
    }
    completed.push(completedMission)

    // Save completed missions
    localStorage.setItem('completedMissions', JSON.stringify(completed))

    // Remove active mission
    localStorage.removeItem('activeMission')

    return completedMission
}

export const getCompletedMissions = () => {
    const missions = localStorage.getItem('completedMissions')
    return missions ? JSON.parse(missions) : []
}

export const getMissionCount = () => {
    return getCompletedMissions().length
}

export const hasMission = (missionId) => {
    const completed = getCompletedMissions()
    const active = getActiveMission()

    if (active && active.id === missionId) return true
    return completed.some(m => m.id === missionId)
}
