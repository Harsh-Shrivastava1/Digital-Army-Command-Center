import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { getAllAchievements, isAchievementUnlocked } from '../utils/achievementUtils'

const AchievementGrid = () => {
    const [achievements, setAchievements] = useState([])

    useEffect(() => {
        const allAchievements = getAllAchievements()
        const achievementsWithStatus = allAchievements.map(achievement => ({
            ...achievement,
            unlocked: isAchievementUnlocked(achievement.id)
        }))
        setAchievements(achievementsWithStatus)
    }, [])

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {achievements.map((achievement, index) => (
                <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative group ${achievement.unlocked ? '' : 'opacity-40'}`}
                >
                    <div className={`p-4 rounded-lg border ${achievement.unlocked
                            ? 'bg-black/60 border-accent/30'
                            : 'bg-black/30 border-white/10'
                        } transition-all duration-300 hover:border-accent/50`}>
                        {/* Icon */}
                        <div className="text-4xl mb-2 text-center">
                            {achievement.icon}
                        </div>

                        {/* Name */}
                        <h4 className="text-sm font-orbitron font-bold text-white text-center mb-1">
                            {achievement.name}
                        </h4>

                        {/* Description */}
                        <p className="text-xs text-gray-400 text-center">
                            {achievement.description}
                        </p>

                        {/* Locked Overlay */}
                        {!achievement.unlocked && (
                            <div className="absolute inset-0 flex items-center justify-center">
                                <svg className="w-8 h-8 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                </svg>
                            </div>
                        )}

                        {/* Unlock Glow */}
                        {achievement.unlocked && (
                            <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                                <div className="absolute inset-0 bg-accent/5 rounded-lg" />
                            </div>
                        )}
                    </div>
                </motion.div>
            ))}
        </div>
    )
}

export default AchievementGrid
