import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import GlassCard from './GlassCard'
import { getDifficultyColor } from '../data/missionData'

const MissionCard = ({ mission, onJoin }) => {
    const difficultyColor = getDifficultyColor(mission.difficulty)

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
        >
            <GlassCard className="relative overflow-hidden group">
                {/* Difficulty Badge */}
                <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 text-xs font-orbitron border rounded-full ${difficultyColor} bg-black/50`}>
                        {mission.difficulty}
                    </span>
                </div>

                {/* Mission Header */}
                <div className="mb-4">
                    <h3 className="text-2xl font-orbitron font-bold text-white mb-2">
                        {mission.name}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                        <span className="flex items-center gap-1">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {mission.location}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {mission.duration}
                        </span>
                    </div>
                </div>

                {/* Mission Brief */}
                <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                    {mission.shortBrief}
                </p>

                {/* Reward XP */}
                <div className="flex items-center gap-2 mb-6">
                    <div className="flex items-center gap-1 text-accent">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="font-bold">{mission.rewardXP} XP</span>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                    <Link to={`/missions/${mission.id}`} className="flex-1">
                        <button className="w-full px-4 py-2 border border-white/20 rounded-lg text-white hover:bg-white/5 transition-all duration-300 font-rajdhani">
                            View Details
                        </button>
                    </Link>
                    <button
                        onClick={() => onJoin(mission)}
                        className="flex-1 px-4 py-2 bg-accent hover:bg-accent-dark text-black font-bold rounded-lg transition-all duration-300 font-rajdhani"
                    >
                        Join Mission
                    </button>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/5 to-transparent" />
                </div>
            </GlassCard>
        </motion.div>
    )
}

export default MissionCard
