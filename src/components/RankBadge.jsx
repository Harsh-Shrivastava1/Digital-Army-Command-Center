import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { getUserXP, getRank } from '../utils/xpUtils'

const RankBadge = ({ size = 'medium' }) => {
    const [rank, setRank] = useState(null)

    useEffect(() => {
        const xp = getUserXP()
        const currentRank = getRank(xp)
        setRank(currentRank)
    }, [])

    if (!rank) return null

    const sizeClasses = {
        small: 'text-sm px-3 py-1',
        medium: 'text-base px-4 py-2',
        large: 'text-xl px-6 py-3'
    }

    const getRankIcon = (rankName) => {
        switch (rankName) {
            case 'Cadet': return '🎖️'
            case 'Lieutenant': return '⭐'
            case 'Captain': return '💎'
            case 'Major': return '👑'
            case 'Commander': return '🏆'
            default: return '🎖️'
        }
    }

    return (
        <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className={`inline-flex items-center gap-2 bg-black/60 border border-white/20 rounded-lg font-orbitron font-bold ${rank.color} ${sizeClasses[size]}`}
        >
            <span className="text-2xl">{getRankIcon(rank.name)}</span>
            <span>{rank.name}</span>
        </motion.div>
    )
}

export default RankBadge
