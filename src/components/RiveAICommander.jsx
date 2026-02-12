import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AI_MESSAGES, TYPING_CONFIG } from '../utils/animationConstants'

const RiveAICommander = ({ compact = false }) => {
    const [currentMessageIndex, setCurrentMessageIndex] = useState(0)
    const [displayedText, setDisplayedText] = useState('')
    const [isTyping, setIsTyping] = useState(true)

    const currentMessage = AI_MESSAGES[currentMessageIndex]

    // Typing animation effect
    useEffect(() => {
        if (!isTyping) return

        let charIndex = 0
        setDisplayedText('')

        const typingInterval = setInterval(() => {
            if (charIndex < currentMessage.length) {
                setDisplayedText(currentMessage.slice(0, charIndex + 1))
                charIndex++
            } else {
                clearInterval(typingInterval)
                setIsTyping(false)

                // Pause before cycling to next message
                setTimeout(() => {
                    setCurrentMessageIndex((prev) => (prev + 1) % AI_MESSAGES.length)
                    setIsTyping(true)
                }, TYPING_CONFIG.pauseDuration)
            }
        }, TYPING_CONFIG.speed)

        return () => clearInterval(typingInterval)
    }, [currentMessage, isTyping])

    if (compact) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-3"
            >
                <div className="flex items-center gap-3">
                    {/* Avatar - Animated Pulse */}
                    <div className="relative">
                        <motion.div
                            className="w-10 h-10 rounded-full bg-gradient-to-br from-accent/30 to-accent/10 border-2 border-accent flex items-center justify-center"
                            animate={{
                                boxShadow: [
                                    '0 0 0 0 rgba(57, 255, 20, 0.4)',
                                    '0 0 0 8px rgba(57, 255, 20, 0)',
                                ],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: 'easeOut',
                            }}
                        >
                            <svg className="w-6 h-6 text-accent" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
                            </svg>
                        </motion.div>
                        {/* Status Indicator */}
                        <motion.div
                            className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-black"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                    </div>

                    {/* Message */}
                    <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-400 font-rajdhani mb-1">AI COMMANDER</p>
                        <p className="text-sm text-white font-rajdhani truncate">
                            {displayedText}
                            {isTyping && (
                                <motion.span
                                    animate={{ opacity: [1, 0] }}
                                    transition={{ duration: 0.5, repeat: Infinity }}
                                    className="inline-block ml-1"
                                >
                                    |
                                </motion.span>
                            )}
                        </p>
                    </div>
                </div>
            </motion.div>
        )
    }

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-6"
        >
            <div className="flex items-start gap-4">
                {/* Avatar - Animated */}
                <div className="relative flex-shrink-0">
                    <motion.div
                        className="w-16 h-16 rounded-full bg-gradient-to-br from-accent/30 to-accent/10 border-4 border-accent flex items-center justify-center"
                        animate={{
                            boxShadow: [
                                '0 0 0 0 rgba(57, 255, 20, 0.4)',
                                '0 0 0 12px rgba(57, 255, 20, 0)',
                            ],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeOut',
                        }}
                    >
                        <svg className="w-10 h-10 text-accent" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
                        </svg>
                    </motion.div>

                    {/* Status Indicator */}
                    <motion.div
                        className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-black"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />

                    {/* Scanning Lines */}
                    <motion.div
                        className="absolute inset-0 rounded-full overflow-hidden pointer-events-none"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-b from-accent/20 to-transparent" />
                    </motion.div>
                </div>

                {/* Content */}
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="text-accent font-orbitron font-bold">AI COMMANDER</h3>
                        <div className="flex items-center gap-1">
                            <motion.div
                                className="w-2 h-2 bg-green-500 rounded-full"
                                animate={{ opacity: [1, 0.3, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            />
                            <span className="text-xs text-green-500 font-rajdhani">ONLINE</span>
                        </div>
                    </div>

                    {/* Message Display */}
                    <div className="bg-black/50 border border-accent/30 rounded-lg p-3 min-h-[60px]">
                        <AnimatePresence mode="wait">
                            <motion.p
                                key={currentMessageIndex}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="text-white font-rajdhani text-sm"
                            >
                                {displayedText}
                                {isTyping && (
                                    <motion.span
                                        animate={{ opacity: [1, 0] }}
                                        transition={{ duration: 0.5, repeat: Infinity }}
                                        className="inline-block ml-1"
                                    >
                                        |
                                    </motion.span>
                                )}
                            </motion.p>
                        </AnimatePresence>
                    </div>

                    {/* System Stats */}
                    <div className="grid grid-cols-3 gap-2 mt-3">
                        {[
                            { label: 'CPU', value: '24%', color: 'text-green-500' },
                            { label: 'MEM', value: '58%', color: 'text-yellow-500' },
                            { label: 'NET', value: '12%', color: 'text-blue-500' },
                        ].map((stat) => (
                            <div key={stat.label} className="text-center">
                                <p className="text-xs text-gray-500 font-rajdhani">{stat.label}</p>
                                <p className={`text-sm font-orbitron font-bold ${stat.color}`}>
                                    {stat.value}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

export default RiveAICommander
