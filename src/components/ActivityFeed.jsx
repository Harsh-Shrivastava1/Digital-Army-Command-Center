import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const ActivityFeed = () => {
    const scrollRef = useRef(null)

    const activities = [
        { time: '14:32:01', type: 'INFO', msg: 'Satellite downlink established - Sector 7G' },
        { time: '14:31:55', type: 'SECURE', msg: 'Encrypted packet stream verified' },
        { time: '14:31:42', type: 'ALERT', msg: 'Anomalous signal detected in quadrant 4' },
        { time: '14:31:15', type: 'INFO', msg: 'System integrity check complete: 99.9%' },
        { time: '14:30:58', type: 'SECURE', msg: 'User authentication handshake successful' },
        { time: '14:30:22', type: 'INFO', msg: 'Background resource allocation optimized' },
        { time: '14:30:05', type: 'INFO', msg: 'Tactical grid update synced' },
        { time: '14:29:48', type: 'ALERT', msg: 'Firewall probing attempt blocked' },
    ]

    // Auto-scroll effect would go here if needed, 
    // but for now keeping it static/simple for clarity as requested "minimal"

    return (
        <section className="relative py-24 border-t border-white/5 bg-black/20">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Header Info */}
                    <div className="lg:col-span-1">
                        <h2 className="text-2xl font-orbitron font-bold text-white mb-6">
                            LIVE SYSTEM FEED
                        </h2>
                        <p className="text-gray-400 font-rajdhani mb-8">
                            Real-time monitoring of all active system processes, security events, and tactical network updates.
                        </p>
                        <div className="flex items-center gap-2 text-neon-green mb-2">
                            <span className="w-2 h-2 bg-neon-green rounded-full animate-pulse" />
                            <span className="text-sm font-bold tracking-wider">LIVE STREAM ACTIVE</span>
                        </div>
                        <div className="text-xs text-gray-600 font-mono">
                            BANDWIDTH: 4.2 TB/s<br />
                            LATENCY: 12ms
                        </div>
                    </div>

                    {/* Feed Output */}
                    <div className="lg:col-span-2">
                        <div className="bg-black/60 border border-white/10 rounded-lg p-6 h-[300px] overflow-hidden relative">
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80 pointer-events-none" />
                            <div className="space-y-3 font-mono text-sm">
                                {activities.map((log, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="flex gap-4 border-b border-white/5 pb-2 last:border-0"
                                    >
                                        <span className="text-gray-500 shrink-0">{log.time}</span>
                                        <span className={`shrink-0 w-16 font-bold ${log.type === 'ALERT' ? 'text-red-500' :
                                                log.type === 'SECURE' ? 'text-neon-green' :
                                                    'text-blue-400'
                                            }`}>
                                            [{log.type}]
                                        </span>
                                        <span className="text-gray-300 truncate">{log.msg}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ActivityFeed
