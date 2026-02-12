import React from 'react'
import { motion } from 'framer-motion'

const ProgressBar = ({ progress = 0, label, showPercentage = true, color = 'accent' }) => {
    const colorClasses = {
        accent: 'from-accent-dark to-accent',
        blue: 'from-blue-600 to-blue-400',
        purple: 'from-purple-600 to-purple-400',
        orange: 'from-orange-600 to-orange-400'
    }

    return (
        <div className="space-y-2">
            {label && (
                <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-300 font-rajdhani">{label}</span>
                    {showPercentage && (
                        <span className="text-gray-400 font-rajdhani">{progress}%</span>
                    )}
                </div>
            )}

            <div className="relative h-2 bg-black/50 rounded-full overflow-hidden border border-white/10">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className={`h-full bg-gradient-to-r ${colorClasses[color]} rounded-full relative`}
                >
                    {/* Animated Shine */}
                    <motion.div
                        animate={{ x: ['-100%', '200%'] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear', repeatDelay: 1 }}
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    />
                </motion.div>
            </div>
        </div>
    )
}

export default ProgressBar
