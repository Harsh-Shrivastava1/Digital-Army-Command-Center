import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DURATION, EASING } from '../utils/animationConstants'

const LottiePreloader = () => {
    const [stage, setStage] = useState('initializing')
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        // Stage 1: Initializing (0-1s)
        const timer1 = setTimeout(() => {
            setStage('granting')
        }, 1000)

        // Stage 2: Access Granted (1-2s)
        const timer2 = setTimeout(() => {
            setStage('complete')
        }, 2000)

        // Progress animation
        const progressInterval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(progressInterval)
                    return 100
                }
                return prev + 2
            })
        }, 40)

        return () => {
            clearTimeout(timer1)
            clearTimeout(timer2)
            clearInterval(progressInterval)
        }
    }, [])

    return (
        <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center">
            {/* Animated Grid Background */}
            <div className="absolute inset-0 opacity-10">
                <div className="tactical-grid h-full w-full" />
            </div>

            {/* Radar Rings */}
            <motion.div
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                {[1, 2, 3].map((i) => (
                    <motion.div
                        key={i}
                        className="absolute border-2 border-accent/20 rounded-full"
                        style={{
                            width: `${i * 200}px`,
                            height: `${i * 200}px`,
                        }}
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.2, 0.4, 0.2],
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            delay: i * 0.3,
                            ease: 'easeInOut',
                        }}
                    />
                ))}
            </motion.div>

            {/* Main Content */}
            <div className="relative z-10 text-center">
                {/* Logo */}
                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.8, ease: EASING.entrance }}
                    className="mb-8 mx-auto w-24 h-24 bg-accent/20 border-4 border-accent rounded-lg flex items-center justify-center"
                >
                    <span className="text-accent font-orbitron font-bold text-4xl">D</span>
                </motion.div>

                {/* Status Text */}
                <AnimatePresence mode="wait">
                    {stage === 'initializing' && (
                        <motion.div
                            key="initializing"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                        >
                            <h2 className="text-2xl font-orbitron font-bold text-accent mb-2">
                                INITIALIZING DEFENSE NETWORK
                            </h2>
                            <div className="flex items-center justify-center space-x-1">
                                {[0, 1, 2].map((i) => (
                                    <motion.div
                                        key={i}
                                        className="w-2 h-2 bg-accent rounded-full"
                                        animate={{
                                            opacity: [0.3, 1, 0.3],
                                            scale: [0.8, 1.2, 0.8],
                                        }}
                                        transition={{
                                            duration: 1,
                                            repeat: Infinity,
                                            delay: i * 0.2,
                                        }}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {stage === 'granting' && (
                        <motion.div
                            key="granting"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.1 }}
                            transition={{ duration: 0.5 }}
                        >
                            <motion.div
                                className="mb-4"
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 0.6 }}
                            >
                                <svg className="w-16 h-16 mx-auto text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <motion.path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: 1 }}
                                        transition={{ duration: 0.8, ease: 'easeOut' }}
                                    />
                                </svg>
                            </motion.div>
                            <h2 className="text-2xl font-orbitron font-bold text-accent">
                                ACCESS GRANTED
                            </h2>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Progress Bar */}
                <motion.div
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 300 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mt-8 mx-auto"
                >
                    <div className="h-1 bg-black/50 rounded-full overflow-hidden border border-accent/30">
                        <motion.div
                            className="h-full bg-gradient-to-r from-accent-dark to-accent"
                            style={{ width: `${progress}%` }}
                            transition={{ duration: 0.1 }}
                        />
                    </div>
                    <p className="text-accent/70 text-sm font-rajdhani mt-2">{progress}%</p>
                </motion.div>
            </div>
        </div>
    )
}

export default LottiePreloader
