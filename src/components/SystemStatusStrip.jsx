import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { DURATION } from '../utils/animationConstants'

const SystemStatusStrip = () => {
    const [time, setTime] = useState(new Date())

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000)
        return () => clearInterval(timer)
    }, [])

    const formatTime = (date) => {
        return date.toLocaleTimeString('en-US', {
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        })
    }

    const items = [
        { label: 'SYSTEM', value: 'ONLINE', color: 'text-neon-green' },
        { label: 'NETWORK', value: 'SECURE', color: 'text-neon-green' },
        { label: 'THREAT', value: 'LOW', color: 'text-blue-400' },
        { label: 'DEFENSE', value: 'ACTIVE', color: 'text-neon-green' },
        { label: 'SERVER', value: 'US-EAST', color: 'text-gray-400' },
    ]

    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.slow, delay: 0.5 }}
            className="w-full border-b border-white/10 bg-black/20 backdrop-blur-sm"
        >
            <div className="max-w-7xl mx-auto px-6 py-2">
                <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-rajdhani tracking-wider">
                    <div className="flex items-center gap-6">
                        {items.map((item, index) => (
                            <div key={index} className="flex items-center gap-2">
                                <span className="text-gray-500">{item.label}:</span>
                                <span className={`font-bold ${item.color} animate-pulse-slow`}>{item.value}</span>
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center gap-4 text-gray-400">
                        <span>T-MINUS</span>
                        <span className="font-mono text-neon-green">{formatTime(time)}</span>
                        <span>UTC</span>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

export default SystemStatusStrip
