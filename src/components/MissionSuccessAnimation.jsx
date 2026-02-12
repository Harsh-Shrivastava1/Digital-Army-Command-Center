import React from 'react'
import { motion } from 'framer-motion'
import { DURATION, EASING } from '../utils/animationConstants'

const MissionSuccessAnimation = ({ onComplete }) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
            onClick={onComplete}
        >
            <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ duration: DURATION.medium, ease: EASING.entrance }}
                className="bg-black/90 border-2 border-accent rounded-lg p-8 text-center max-w-md"
            >
                {/* Success Icon with Animation */}
                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: EASING.entrance }}
                    className="mb-6"
                >
                    <div className="relative mx-auto w-24 h-24">
                        {/* Outer Ring */}
                        <motion.div
                            className="absolute inset-0 border-4 border-accent rounded-full"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                        />

                        {/* Pulse Rings */}
                        {[0, 1, 2].map((i) => (
                            <motion.div
                                key={i}
                                className="absolute inset-0 border-2 border-accent rounded-full"
                                animate={{
                                    scale: [1, 1.5, 1.5],
                                    opacity: [0.5, 0, 0],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    delay: i * 0.4,
                                    ease: 'easeOut',
                                }}
                            />
                        ))}

                        {/* Checkmark */}
                        <svg className="absolute inset-0 w-full h-full text-accent p-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <motion.path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={3}
                                d="M5 13l4 4L19 7"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
                            />
                        </svg>
                    </div>
                </motion.div>

                {/* Text */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                >
                    <h2 className="text-3xl font-orbitron font-bold text-accent mb-2">
                        MISSION ACCEPTED
                    </h2>
                    <p className="text-gray-300 font-rajdhani text-lg">
                        Good luck, Commander
                    </p>
                </motion.div>

                {/* Decorative Elements */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="mt-6 h-1 bg-gradient-to-r from-transparent via-accent to-transparent"
                />
            </motion.div>
        </motion.div>
    )
}

export default MissionSuccessAnimation
