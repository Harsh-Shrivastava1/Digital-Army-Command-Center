import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import GlassCard from '../components/GlassCard'
import RankBadge from '../components/RankBadge'
import { getUserXP, getRank } from '../utils/xpUtils'
import { getMissionCount, getActiveMission } from '../utils/missionUtils'
import { getAchievementProgress } from '../utils/achievementUtils'

const Dashboard = () => {
    const [stats, setStats] = useState({
        xp: 0,
        rank: null,
        missionsCompleted: 0,
        achievementProgress: { unlocked: 0, total: 0, percentage: 0 }
    })
    const [activeMission, setActiveMission] = useState(null)
    const [animatedXP, setAnimatedXP] = useState(0)
    const [animatedMissions, setAnimatedMissions] = useState(0)

    useEffect(() => {
        const xp = getUserXP()
        const rank = getRank(xp)
        const missionsCompleted = getMissionCount()
        const achievementProgress = getAchievementProgress()
        const active = getActiveMission()

        setStats({ xp, rank, missionsCompleted, achievementProgress })
        setActiveMission(active)

        // Animate numbers
        animateNumber(0, xp, setAnimatedXP, 1500)
        animateNumber(0, missionsCompleted, setAnimatedMissions, 1000)
    }, [])

    const animateNumber = (start, end, setter, duration) => {
        const range = end - start
        const increment = range / (duration / 16)
        let current = start

        const timer = setInterval(() => {
            current += increment
            if (current >= end) {
                setter(end)
                clearInterval(timer)
            } else {
                setter(Math.floor(current))
            }
        }, 16)
    }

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
                            COMMAND DASHBOARD
                        </h1>
                        <p className="text-xl text-gray-400 font-rajdhani">
                            Mission Control Center
                        </p>
                    </motion.div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                        {/* Total XP */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <GlassCard className="text-center">
                                <div className="text-accent mb-2">
                                    <svg className="w-12 h-12 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                </div>
                                <h3 className="text-gray-400 text-sm font-rajdhani mb-2">TOTAL XP</h3>
                                <p className="text-4xl font-orbitron font-bold text-white">{animatedXP}</p>
                            </GlassCard>
                        </motion.div>

                        {/* Current Rank */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <GlassCard className="text-center">
                                <div className="text-yellow-400 mb-2">
                                    <svg className="w-12 h-12 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <h3 className="text-gray-400 text-sm font-rajdhani mb-2">CURRENT RANK</h3>
                                {stats.rank && (
                                    <p className={`text-2xl font-orbitron font-bold ${stats.rank.color}`}>
                                        {stats.rank.name}
                                    </p>
                                )}
                            </GlassCard>
                        </motion.div>

                        {/* Missions Completed */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <GlassCard className="text-center">
                                <div className="text-blue-400 mb-2">
                                    <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-gray-400 text-sm font-rajdhani mb-2">MISSIONS COMPLETED</h3>
                                <p className="text-4xl font-orbitron font-bold text-white">{animatedMissions}</p>
                            </GlassCard>
                        </motion.div>

                        {/* Achievements */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            <GlassCard className="text-center">
                                <div className="text-purple-400 mb-2">
                                    <svg className="w-12 h-12 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <h3 className="text-gray-400 text-sm font-rajdhani mb-2">ACHIEVEMENTS</h3>
                                <p className="text-4xl font-orbitron font-bold text-white">
                                    {stats.achievementProgress.unlocked}/{stats.achievementProgress.total}
                                </p>
                            </GlassCard>
                        </motion.div>
                    </div>

                    {/* Active Mission Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="mb-12"
                    >
                        <h2 className="text-3xl font-orbitron font-bold text-white mb-6">ACTIVE MISSION</h2>
                        {activeMission ? (
                            <GlassCard className="border-l-4 border-l-accent">
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-orbitron font-bold text-accent mb-2">
                                            {activeMission.name}
                                        </h3>
                                        <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                                            <span className="flex items-center gap-1">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                </svg>
                                                {activeMission.location}
                                            </span>
                                            <span className={`px-2 py-1 border rounded-full ${getDifficultyColor(activeMission.difficulty)}`}>
                                                {activeMission.difficulty}
                                            </span>
                                            <span className="text-accent">{activeMission.rewardXP} XP</span>
                                        </div>
                                    </div>
                                    <Link to={`/missions/${activeMission.id}`}>
                                        <button className="px-6 py-2 bg-accent hover:bg-accent-dark text-black font-bold rounded-lg transition-all duration-300">
                                            View Mission
                                        </button>
                                    </Link>
                                </div>
                            </GlassCard>
                        ) : (
                            <GlassCard className="text-center py-12">
                                <p className="text-2xl text-gray-400 font-rajdhani mb-4">NO ACTIVE MISSION</p>
                                <Link to="/missions">
                                    <button className="px-8 py-3 bg-accent hover:bg-accent-dark text-black font-bold rounded-lg transition-all duration-300">
                                        Browse Missions
                                    </button>
                                </Link>
                            </GlassCard>
                        )}
                    </motion.div>

                    {/* Quick Actions */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                    >
                        <h2 className="text-3xl font-orbitron font-bold text-white mb-6">QUICK ACTIONS</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <Link to="/missions">
                                <GlassCard className="text-center hover:border-accent/50 transition-all duration-300 cursor-pointer group">
                                    <div className="text-accent mb-3 group-hover:scale-110 transition-transform">
                                        <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                                        </svg>
                                    </div>
                                    <h3 className="text-xl font-orbitron font-bold text-white">Browse Missions</h3>
                                </GlassCard>
                            </Link>

                            <Link to="/profile">
                                <GlassCard className="text-center hover:border-accent/50 transition-all duration-300 cursor-pointer group">
                                    <div className="text-accent mb-3 group-hover:scale-110 transition-transform">
                                        <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-xl font-orbitron font-bold text-white">View Profile</h3>
                                </GlassCard>
                            </Link>

                            <GlassCard className="text-center hover:border-accent/50 transition-all duration-300 cursor-pointer group">
                                <div className="text-accent mb-3 group-hover:scale-110 transition-transform">
                                    <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-orbitron font-bold text-white">Mission History</h3>
                            </GlassCard>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

// Helper function
const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
        case 'Low': return 'text-green-500 border-green-500'
        case 'Medium': return 'text-yellow-500 border-yellow-500'
        case 'High': return 'text-orange-500 border-orange-500'
        case 'Extreme': return 'text-red-500 border-red-500'
        default: return 'text-gray-500 border-gray-500'
    }
}

export default Dashboard
