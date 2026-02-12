import React from 'react'
import { motion } from 'framer-motion'

const SystemLog = () => {
    const logs = [
        { time: '14:20:01', msg: 'System integrity check complete', type: 'info' },
        { time: '14:19:55', msg: 'Encryption keys rotated', type: 'success' },
        { time: '14:19:42', msg: 'Inbound packet filtered', type: 'warning' },
        { time: '14:18:30', msg: 'Neural network optimizing', type: 'info' },
    ]

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
            className="hidden lg:block absolute bottom-12 left-8 w-80 bg-black/40 backdrop-blur-md border border-white/5 rounded-lg overflow-hidden p-4"
        >
            <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
                <span className="text-xs font-orbitron text-gray-400">SYSTEM LOG</span>
                <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
                    <span className="text-[10px] text-neon-green">LIVE</span>
                </span>
            </div>
            <div className="space-y-2 font-mono text-[10px]">
                {logs.map((log, i) => (
                    <div key={i} className="flex gap-3 opacity-70 hover:opacity-100 transition-opacity">
                        <span className="text-gray-500">{log.time}</span>
                        <span className={
                            log.type === 'success' ? 'text-neon-green' :
                                log.type === 'warning' ? 'text-yellow-500' :
                                    'text-blue-400'
                        }>{log.msg}</span>
                    </div>
                ))}
            </div>
        </motion.div>
    )
}

export default SystemLog
