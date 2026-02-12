import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const WarMode = ({ isActive, onDeactivate }) => {
    if (!isActive) return null

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 pointer-events-none"
            >
                {/* Red Alert Overlay */}
                <motion.div
                    animate={{ opacity: [0.1, 0.3, 0.1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="absolute inset-0 bg-red-600"
                />

                {/* Pulsing Border */}
                <motion.div
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="absolute inset-0 border-8 border-red-500"
                />

                {/* Alert Text */}
                <div className="absolute top-8 left-1/2 transform -translate-x-1/2">
                    <motion.div
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 0.5, repeat: Infinity }}
                        className="bg-red-600/90 border-2 border-red-400 px-8 py-4 rounded-lg"
                    >
                        <p className="text-white font-orbitron font-bold text-2xl text-center">
                            ⚠️ WAR MODE ACTIVATED ⚠️
                        </p>
                        <p className="text-red-200 font-rajdhani text-sm text-center mt-2">
                            Press ESC to deactivate
                        </p>
                    </motion.div>
                </div>

                {/* Corner Indicators */}
                {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((position) => (
                    <motion.div
                        key={position}
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: position.includes('right') ? 0.3 : 0 }}
                        className={`absolute w-16 h-16 border-red-500 ${position === 'top-left' ? 'top-4 left-4 border-t-4 border-l-4' :
                                position === 'top-right' ? 'top-4 right-4 border-t-4 border-r-4' :
                                    position === 'bottom-left' ? 'bottom-4 left-4 border-b-4 border-l-4' :
                                        'bottom-4 right-4 border-b-4 border-r-4'
                            }`}
                    />
                ))}

                {/* Scanlines */}
                <motion.div
                    animate={{ y: ['-100%', '100%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0"
                    style={{
                        background: 'linear-gradient(transparent 0%, rgba(255, 0, 0, 0.1) 50%, transparent 100%)',
                        height: '100px'
                    }}
                />

                {/* ESC Key Listener */}
                <div
                    className="absolute inset-0 pointer-events-auto"
                    onClick={onDeactivate}
                    onKeyDown={(e) => e.key === 'Escape' && onDeactivate()}
                    tabIndex={0}
                />
            </motion.div>
        </AnimatePresence>
    )
}

export default WarMode
