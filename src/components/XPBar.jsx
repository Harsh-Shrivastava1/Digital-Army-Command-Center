import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { getUserXP, getRank, getNextRank, getXPProgress, getXPToNextRank } from '../utils/xpUtils'

const XPBar = () => {
    const [xp, setXP] = useState(0)
    const [progress, setProgress] = useState(0)
    const [currentRank, setCurrentRank] = useState(null)
    const [nextRank, setNextRank] = useState(null)
    const [xpToNext, setXPToNext] = useState(0)

    useEffect(() => {
        const currentXP = getUserXP()
        const rank = getRank(currentXP)
        const next = getNextRank(currentXP)
        const prog = getXPProgress(currentXP)
        const toNext = getXPToNextRank(currentXP)

        setXP(currentXP)
        setCurrentRank(rank)
        setNextRank(next)
        setProgress(prog)
        setXPToNext(toNext)
    }, [])

    if (!currentRank) return null

    return (
        <div className="space-y-2">
            {/* XP Info */}
            <div className="flex justify-between items-center text-sm">
                <span className={`font-orbitron font-bold ${currentRank.color}`}>
                    {currentRank.name}
                </span>
                {nextRank ? (
                    <span className="text-gray-400 font-rajdhani">
                        {xpToNext} XP to {nextRank.name}
                    </span>
                ) : (
                    <span className="text-yellow-400 font-rajdhani">
                        MAX RANK
                    </span>
                )}
            </div>

            {/* Progress Bar */}
            <div className="relative h-3 bg-black/50 rounded-full overflow-hidden border border-white/10">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-accent-dark to-accent rounded-full relative"
                >
                    {/* Animated Shine */}
                    <motion.div
                        animate={{ x: ['-100%', '200%'] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    />
                </motion.div>
            </div>

            {/* XP Count */}
            <div className="text-center">
                <span className="text-2xl font-orbitron font-bold text-accent">{xp}</span>
                <span className="text-gray-400 text-sm ml-2">Total XP</span>
            </div>
        </div>
    )
}

export default XPBar
