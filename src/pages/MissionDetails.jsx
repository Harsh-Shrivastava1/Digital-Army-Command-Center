import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import GlassCard from '../components/GlassCard'
import RadarBackground from '../components/RadarBackground'
import { getMissionById, getDifficultyColor } from '../data/missionData'
import { acceptMission, getActiveMission } from '../utils/missionUtils'
import { addXP } from '../utils/xpUtils'
import { checkAchievements } from '../utils/achievementUtils'

const MissionDetails = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [mission, setMission] = useState(null)
    const [showSuccess, setShowSuccess] = useState(false)
    const [activeMission, setActiveMission] = useState(null)

    useEffect(() => {
        const missionData = getMissionById(id)
        setMission(missionData)

        const active = getActiveMission()
        setActiveMission(active)
    }, [id])

    const handleAcceptMission = () => {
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

        // Accept mission and add XP
        acceptMission(mission)
        addXP(mission.rewardXP)

        // Check for achievements
        const newAchievements = checkAchievements()

        // Show success animation
        setShowSuccess(true)
        setTimeout(() => {
            navigate('/profile')
        }, 2500)
    }

    if (!mission) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center">
                <p className="text-2xl text-gray-400">Mission not found</p>
            </div>
        )
    }

    const difficultyColor = getDifficultyColor(mission.difficulty)

    return (
        <div className="min-h-screen bg-black text-white">
            <RadarBackground />

            <div className="relative z-10 px-4 pt-8 pb-12">
                <div className="max-w-4xl mx-auto">
                    {/* Back Button */}
                    <motion.button
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        onClick={() => navigate('/missions')}
                        className="mb-6 flex items-center gap-2 text-gray-400 hover:text-accent transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Missions
                    </motion.button>

                    {/* Mission Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <h1 className="text-4xl md:text-5xl font-orbitron font-bold text-white">
                                {mission.name}
                            </h1>
                            <span className={`px-4 py-2 text-sm font-orbitron border rounded-full ${difficultyColor} bg-black/50`}>
                                {mission.difficulty}
                            </span>
                        </div>

                        <div className="flex flex-wrap gap-4 text-gray-400">
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                </svg>
                                {mission.location}
                            </div>
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {mission.duration}
                            </div>
                            <div className="flex items-center gap-2 text-accent">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                {mission.rewardXP} XP Reward
                            </div>
                        </div>
                    </motion.div>

                    {/* Mission Details */}
                    <div className="space-y-6">
                        {/* Full Briefing */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <GlassCard>
                                <h2 className="text-2xl font-orbitron font-bold text-accent mb-4">MISSION BRIEFING</h2>
                                <p className="text-gray-300 leading-relaxed">{mission.fullBriefing}</p>
                            </GlassCard>
                        </motion.div>

                        {/* Objective */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <GlassCard>
                                <h2 className="text-2xl font-orbitron font-bold text-accent mb-4">OBJECTIVE</h2>
                                <p className="text-gray-300 leading-relaxed">{mission.objective}</p>
                            </GlassCard>
                        </motion.div>

                        {/* Background */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <GlassCard>
                                <h2 className="text-2xl font-orbitron font-bold text-accent mb-4">BACKGROUND</h2>
                                <p className="text-gray-300 leading-relaxed">{mission.background}</p>
                            </GlassCard>
                        </motion.div>

                        {/* Risk & Skills */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="grid md:grid-cols-2 gap-6"
                        >
                            <GlassCard>
                                <h3 className="text-xl font-orbitron font-bold text-white mb-3">Risk Level</h3>
                                <p className={`text-lg font-bold ${difficultyColor}`}>{mission.riskLevel}</p>
                            </GlassCard>

                            <GlassCard>
                                <h3 className="text-xl font-orbitron font-bold text-white mb-3">Required Skills</h3>
                                <ul className="space-y-2">
                                    {mission.requiredSkills.map((skill, index) => (
                                        <li key={index} className="flex items-center gap-2 text-gray-300">
                                            <span className="text-accent">•</span>
                                            {skill}
                                        </li>
                                    ))}
                                </ul>
                            </GlassCard>
                        </motion.div>

                        {/* Commander Note */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            <GlassCard className="border-l-4 border-l-accent">
                                <div className="flex items-start gap-3">
                                    <div className="text-3xl">🎖️</div>
                                    <div>
                                        <h3 className="text-lg font-orbitron font-bold text-accent mb-2">Commander's Note</h3>
                                        <p className="text-gray-300 italic">"{mission.commanderNote}"</p>
                                    </div>
                                </div>
                            </GlassCard>
                        </motion.div>

                        {/* Accept Button */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="flex justify-center pt-6"
                        >
                            <button
                                onClick={handleAcceptMission}
                                disabled={activeMission !== null}
                                className={`px-12 py-4 text-xl font-orbitron font-bold rounded-lg transition-all duration-300 ${activeMission
                                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                                    : 'bg-accent hover:bg-accent-dark text-black hover:scale-105'
                                    }`}
                            >
                                {activeMission ? 'MISSION ALREADY ACTIVE' : 'ACCEPT MISSION'}
                            </button>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Success Animation */}
            {showSuccess && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
                >
                    <div className="text-center">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 200 }}
                            className="text-8xl mb-6"
                        >
                            ✓
                        </motion.div>
                        <h2 className="text-4xl font-orbitron font-bold text-accent mb-4">
                            MISSION ACCEPTED
                        </h2>
                        <p className="text-xl text-gray-300 font-rajdhani">
                            Commander, prepare for deployment
                        </p>
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 2 }}
                            className="h-1 bg-accent mt-6 rounded-full"
                        />
                    </div>
                </motion.div>
            )}
        </div>
    )
}

export default MissionDetails
