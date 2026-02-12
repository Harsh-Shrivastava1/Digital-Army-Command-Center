import React from 'react'
import { motion } from 'framer-motion'

const ScanlineOverlay = () => {
    return (
        <>
            {/* Horizontal scanlines - Ultra subtle */}
            <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03]">
                <div
                    className="w-full h-full"
                    style={{
                        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(57, 255, 20, 0.03) 2px, rgba(57, 255, 20, 0.03) 4px)',
                    }}
                />
            </div>

            {/* Moving scanline */}
            <motion.div
                animate={{ y: ['-100%', '100%'] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="fixed inset-0 pointer-events-none z-50"
                style={{
                    background: 'linear-gradient(transparent 0%, rgba(57, 255, 20, 0.02) 50%, transparent 100%)',
                    height: '200px'
                }}
            />
        </>
    )
}

export default ScanlineOverlay
