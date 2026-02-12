import React from 'react'
import { motion } from 'framer-motion'

const TacticalGrid = () => {
    return (
        <div className="absolute inset-0 pointer-events-none z-[-1] overflow-hidden">
            {/* Dot Grid */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: 'radial-gradient(#39ff14 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }}
            />

            {/* Horizontal Lines */}
            <div className="absolute top-1/3 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-green/10 to-transparent" />
            <div className="absolute bottom-1/3 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-green/10 to-transparent" />

            {/* Vertical Lines */}
            <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-neon-green/10 to-transparent" />
            <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-neon-green/10 to-transparent" />

            {/* Corner Accents */}
            <div className="absolute top-32 left-8 w-16 h-16 border-t border-l border-neon-green/20 rounded-tl-xl" />
            <div className="absolute bottom-32 right-8 w-16 h-16 border-b border-r border-neon-green/20 rounded-br-xl" />
        </div>
    )
}

export default TacticalGrid
