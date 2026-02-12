import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const MissionOverlay = ({ isOpen, onClose }) => {
    const [missions, setMissions] = useState([
        { id: 1, title: 'Secure Northern Perimeter', status: 'active', priority: 'high' },
        { id: 2, title: 'Intercept Communications', status: 'pending', priority: 'medium' },
        { id: 3, title: 'Deploy Reconnaissance', status: 'active', priority: 'high' },
        { id: 4, title: 'Establish FOB Alpha', status: 'completed', priority: 'low' },
        { id: 5, title: 'Neutralize Cyber Threats', status: 'active', priority: 'critical' }
    ])

    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape' || e.key === 'm' || e.key === 'M') {
                onClose()
            }
        }
        window.addEventListener('keydown', handleEsc)
        return () => window.removeEventListener('keydown', handleEsc)
    }, [onClose])

    if (!isOpen) return null

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'critical': return 'text-red-500 border-red-500'
            case 'high': return 'text-orange-500 border-orange-500'
            case 'medium': return 'text-yellow-500 border-yellow-500'
            case 'low': return 'text-green-500 border-green-500'
            default: return 'text-gray-500 border-gray-500'
        }
    }

    const getStatusColor = (status) => {
        switch (status) {
            case 'active': return 'bg-neon-green'
            case 'pending': return 'bg-yellow-500'
            case 'completed': return 'bg-gray-500'
            default: return 'bg-gray-500'
        }
    }

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, y: 50 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 50 }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-4xl max-h-[80vh] overflow-auto glass border-2 border-neon-green rounded-lg p-8"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-3xl font-orbitron font-bold text-neon-green text-glow-green">
                                ACTIVE MISSIONS
                            </h2>
                            <p className="text-gray-400 font-rajdhani mt-1">Classified Operations Overview</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-neon-green hover:text-red-500 transition-colors text-2xl"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Mission List */}
                    <div className="space-y-4">
                        {missions.map((mission, index) => (
                            <motion.div
                                key={mission.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="glass-card p-4 border-l-4 border-neon-green hover:bg-neon-green/5 transition-all"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-4">
                                        {/* Status Indicator */}
                                        <motion.div
                                            animate={mission.status === 'active' ? { scale: [1, 1.2, 1] } : {}}
                                            transition={{ duration: 2, repeat: Infinity }}
                                            className={`w-3 h-3 rounded-full ${getStatusColor(mission.status)}`}
                                        />

                                        {/* Mission Info */}
                                        <div>
                                            <h3 className="text-white font-orbitron font-semibold">
                                                {mission.title}
                                            </h3>
                                            <p className="text-gray-400 font-rajdhani text-sm mt-1">
                                                Status: <span className="capitalize">{mission.status}</span>
                                            </p>
                                        </div>
                                    </div>

                                    {/* Priority Badge */}
                                    <div className={`px-3 py-1 border rounded-full font-rajdhani text-xs uppercase ${getPriorityColor(mission.priority)}`}>
                                        {mission.priority}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Footer */}
                    <div className="mt-8 pt-6 border-t border-neon-green/30">
                        <p className="text-center text-gray-400 font-rajdhani text-sm">
                            Press <span className="text-neon-green font-bold">M</span> or <span className="text-neon-green font-bold">ESC</span> to close
                        </p>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    )
}

export default MissionOverlay
