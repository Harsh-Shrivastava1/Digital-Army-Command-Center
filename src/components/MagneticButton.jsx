import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'

const MagneticButton = ({ children, variant = 'primary', className = '', ...props }) => {
    const [position, setPosition] = useState({ x: 0, y: 0 })
    const [isHovered, setIsHovered] = useState(false)
    const buttonRef = useRef(null)

    const handleMouseMove = (e) => {
        if (!buttonRef.current) return

        const rect = buttonRef.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2

        const distanceX = e.clientX - centerX
        const distanceY = e.clientY - centerY

        // Magnetic effect within 100px radius
        const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2)
        const maxDistance = 100

        if (distance < maxDistance) {
            const strength = 0.3
            setPosition({
                x: distanceX * strength,
                y: distanceY * strength
            })
        }
    }

    const handleMouseLeave = () => {
        setPosition({ x: 0, y: 0 })
        setIsHovered(false)
    }

    const baseStyles = variant === 'primary'
        ? 'bg-neon-green text-black hover:bg-neon-green/90'
        : variant === 'outline'
            ? 'border-2 border-neon-green text-neon-green hover:bg-neon-green/10'
            : 'bg-gray-800 text-white hover:bg-gray-700'

    return (
        <motion.button
            ref={buttonRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            animate={{
                x: position.x,
                y: position.y,
                scale: isHovered ? 1.05 : 1
            }}
            whileTap={{ scale: 0.95 }}
            transition={{
                type: 'spring',
                stiffness: 300,
                damping: 20
            }}
            className={`relative px-6 py-3 font-orbitron font-semibold rounded-lg transition-all duration-300 overflow-hidden ${baseStyles} ${className}`}
            {...props}
        >
            {/* Glow pulse effect */}
            <motion.div
                animate={{
                    opacity: isHovered ? [0.5, 1, 0.5] : 0,
                    scale: isHovered ? [1, 1.2, 1] : 1
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 bg-neon-green/30 blur-xl"
            />

            {/* Ripple shockwave on click */}
            <motion.div
                className="absolute inset-0 rounded-lg"
                whileTap={{
                    scale: [1, 1.5],
                    opacity: [0.5, 0]
                }}
                transition={{ duration: 0.6 }}
                style={{
                    background: 'radial-gradient(circle, rgba(57, 255, 20, 0.4) 0%, transparent 70%)'
                }}
            />

            <span className="relative z-10">{children}</span>
        </motion.button>
    )
}

export default MagneticButton
