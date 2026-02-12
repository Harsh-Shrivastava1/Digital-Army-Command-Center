import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import MissionCard from '../components/MissionCard'
import MissionSuccessAnimation from '../components/MissionSuccessAnimation'
import { missions } from '../data/missionData'
import { acceptMission, getActiveMission } from '../utils/missionUtils'
import { checkAchievements } from '../utils/achievementUtils'

const Missions = () => {
    const navigate = useNavigate()
    const [filter, setFilter] = useState('All')
    const [activeMission, setActiveMission] = useState(null)
    const [showSuccess, setShowSuccess] = useState(false)

    useEffect(() => {
        const active = getActiveMission()
        setActiveMission(active)
    }, [])

    const handleJoinMission = (mission) => {
        // Check if user is authenticated
        const user = localStorage.getItem('user')
        if (!user) {
            navigate('/login')
            return
        }

        // Check if already has active mission
        if (activeMission) {
            alert('You already have an active mission. Complete it first!')
            return
        }

        // Accept mission
        const accepted = acceptMission(mission)
        setActiveMission(accepted)

        // Check for achievements
        checkAchievements()

        // Show success message
        setShowSuccess(true)
        setTimeout(() => {
            setShowSuccess(false)
            navigate('/dashboard')
        }, 2500) // Match animation duration
    }

    const filteredMissions = filter === 'All'
        ? missions
        : missions.filter(m => m.difficulty === filter)

    return (
        <div className="min-h-[calc(100vh-4rem)]">
            <div className="relative px-6">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-12"
                    >
                        <h1 className="text-5xl md:text-6xl font-orbitron font-bold text-accent text-glow-green mb-4">
                            AVAILABLE MISSIONS
                        </h1>
                        <p className="text-xl text-gray-400 font-rajdhani">
                            Select your next operation, Commander
                        </p>
                    </motion.div>

                    {/* Filter Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-wrap gap-3 mb-8"
                    >
                        {['All', 'Low', 'Medium', 'High', 'Extreme'].map((difficulty) => (
                            <button
                                key={difficulty}
                                onClick={() => setFilter(difficulty)}
                                className={`px-6 py-2 rounded-lg font-rajdhani font-bold transition-all duration-300 ${filter === difficulty
                                    ? 'bg-accent text-black'
                                    : 'bg-black/60 border border-white/20 text-white hover:border-accent/50'
                                    }`}
                            >
                                {difficulty}
                            </button>
                        ))}
                    </motion.div>

                    {/* Mission Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredMissions.map((mission, index) => (
                            <motion.div
                                key={mission.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 * index }}
                            >
                                <MissionCard
                                    mission={mission}
                                    onJoin={handleJoinMission}
                                />
                            </motion.div>
                        ))}
                    </div>

                    {/* No missions message */}
                    {filteredMissions.length === 0 && (
                        <div className="text-center py-20">
                            <p className="text-2xl text-gray-400 font-rajdhani">
                                No missions available for this difficulty level
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Success Animation */}
            <AnimatePresence>
                {showSuccess && (
                    <MissionSuccessAnimation
                        onComplete={() => {
                            setShowSuccess(false)
                            navigate('/dashboard')
                        }}
                    />
                )}
            </AnimatePresence>
        </div>
    )
}

export default Missions
