import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Loader = () => {
    const [currentStage, setCurrentStage] = useState(0)
    const [progress, setProgress] = useState(0)
    const [displayText, setDisplayText] = useState('')
    const [isTyping, setIsTyping] = useState(true)

    const stages = [
        { text: 'Initializing Defense Network...', duration: 1200 },
        { text: 'Connecting to Satellite Grid...', duration: 1000 },
        { text: 'Decrypting Access Codes...', duration: 1300 },
        { text: 'Verifying Credentials...', duration: 900 },
        { text: 'Access Granted.', duration: 800 },
        { text: 'Welcome Commander.', duration: 1000 }
    ]

    // Typing animation effect
    useEffect(() => {
        if (currentStage >= stages.length) return

        const currentText = stages[currentStage].text
        let charIndex = 0
        setDisplayText('')
        setIsTyping(true)

        const typingInterval = setInterval(() => {
            if (charIndex < currentText.length) {
                setDisplayText(currentText.slice(0, charIndex + 1))
                charIndex++
            } else {
                setIsTyping(false)
                clearInterval(typingInterval)
            }
        }, 30)

        return () => clearInterval(typingInterval)
    }, [currentStage])

    // Progress and stage advancement
    useEffect(() => {
        if (currentStage >= stages.length) return

        const stageDuration = stages[currentStage].duration
        const progressInterval = setInterval(() => {
            setProgress(prev => {
                const increment = 100 / (stageDuration / 50)
                return Math.min(prev + increment, 100)
            })
        }, 50)

        const stageTimer = setTimeout(() => {
            if (currentStage < stages.length - 1) {
                setCurrentStage(prev => prev + 1)
                setProgress(0)
            }
        }, stageDuration)

        return () => {
            clearInterval(progressInterval)
            clearTimeout(stageTimer)
        }
    }, [currentStage])

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black"
        >
            {/* Tactical Grid Background */}
            <div className="absolute inset-0 tactical-grid opacity-20" />

            {/* Scanline Effect */}
            <motion.div
                animate={{ y: ['-100%', '100%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'linear-gradient(transparent 0%, rgba(57, 255, 20, 0.03) 50%, transparent 100%)',
                    height: '200px'
                }}
            />

            <div className="relative z-10 w-full max-w-2xl px-8">
                {/* Logo */}
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center justify-center w-20 h-20 border-4 border-neon-green rounded-lg mb-4">
                        <span className="text-3xl font-orbitron font-bold text-neon-green">D</span>
                    </div>
                    <h1 className="text-2xl font-orbitron font-bold text-neon-green text-glow-green">
                        DIGITAL ARMY
                    </h1>
                    <p className="text-sm font-rajdhani text-gray-400 mt-1">COMMAND CENTER</p>
                </motion.div>

                {/* Status Text with Typing Effect */}
                <div className="mb-8 h-8">
                    <AnimatePresence mode="wait">
                        <motion.p
                            key={currentStage}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="text-neon-green font-orbitron text-lg text-center"
                        >
                            {displayText}
                            {isTyping && (
                                <motion.span
                                    animate={{ opacity: [1, 0] }}
                                    transition={{ duration: 0.5, repeat: Infinity }}
                                    className="inline-block ml-1"
                                >
                                    _
                                </motion.span>
                            )}
                        </motion.p>
                    </AnimatePresence>
                </div>

                {/* Progress Bar */}
                <div className="relative">
                    {/* Background bar */}
                    <div className="h-2 bg-night-ops-800 border border-neon-green/30 rounded-full overflow-hidden">
                        {/* Progress fill */}
                        <motion.div
                            className="h-full bg-gradient-to-r from-neon-green to-tactical-gold relative"
                            style={{ width: `${progress}%` }}
                            transition={{ duration: 0.1 }}
                        >
                            {/* Glow effect */}
                            <div className="absolute inset-0 bg-neon-green opacity-50 blur-sm" />
                        </motion.div>
                    </div>

                    {/* Progress percentage */}
                    <motion.p
                        className="text-center text-neon-green font-rajdhani text-sm mt-3"
                        animate={{ opacity: [0.5, 1] }}
                        transition={{ duration: 0.5, repeat: Infinity }}
                    >
                        {Math.round(progress)}%
                    </motion.p>
                </div>

                {/* Stage Indicators */}
                <div className="flex justify-center gap-2 mt-8">
                    {stages.map((_, index) => (
                        <motion.div
                            key={index}
                            className={`w-2 h-2 rounded-full ${index <= currentStage
                                    ? 'bg-neon-green glow-green'
                                    : 'bg-night-ops-700 border border-neon-green/30'
                                }`}
                            animate={
                                index === currentStage
                                    ? { scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }
                                    : {}
                            }
                            transition={{ duration: 0.8, repeat: Infinity }}
                        />
                    ))}
                </div>

                {/* Flicker Effect Overlay */}
                <motion.div
                    animate={{ opacity: [0, 0.1, 0] }}
                    transition={{ duration: 0.1, repeat: Infinity, repeatDelay: Math.random() * 2 }}
                    className="absolute inset-0 bg-neon-green pointer-events-none"
                />
            </div>
        </motion.div>
    )
}

export default Loader
