import React, { useState } from 'react'
import { motion } from 'framer-motion'

const AnimatedButton = ({
    children,
    onClick,
    variant = 'primary',
    className = '',
    type = 'button',
    disabled = false
}) => {
    const [ripples, setRipples] = useState([])

    const handleClick = (e) => {
        const button = e.currentTarget
        const rect = button.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top

        const newRipple = {
            x,
            y,
            id: Date.now()
        }

        setRipples([...ripples, newRipple])

        setTimeout(() => {
            setRipples(ripples => ripples.filter(r => r.id !== newRipple.id))
        }, 600)

        if (onClick) onClick(e)
    }

    const variants = {
        primary: 'bg-gradient-to-r from-night-ops-500 to-night-ops-700 hover:from-night-ops-400 hover:to-night-ops-600 border-neon-green text-neon-green',
        secondary: 'bg-gradient-to-r from-tactical-gold/20 to-tactical-gold/10 hover:from-tactical-gold/30 hover:to-tactical-gold/20 border-tactical-gold text-tactical-gold',
        outline: 'bg-transparent hover:bg-neon-green/10 border-neon-green text-neon-green'
    }

    return (
        <motion.button
            type={type}
            onClick={handleClick}
            disabled={disabled}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`
        relative overflow-hidden
        px-8 py-3 rounded-lg
        border-2 font-orbitron font-semibold
        transition-all duration-300
        ${variants[variant]}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
        >
            {/* Ripple Effect */}
            {ripples.map(ripple => (
                <span
                    key={ripple.id}
                    className="absolute bg-white/30 rounded-full animate-ripple pointer-events-none"
                    style={{
                        left: ripple.x,
                        top: ripple.y,
                        width: 10,
                        height: 10,
                        transform: 'translate(-50%, -50%)'
                    }}
                />
            ))}

            {/* Button Content */}
            <span className="relative z-10">{children}</span>

            {/* Glow Effect */}
            <motion.div
                className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300"
                style={{
                    background: variant === 'primary'
                        ? 'radial-gradient(circle at center, rgba(57, 255, 20, 0.2), transparent)'
                        : 'radial-gradient(circle at center, rgba(212, 175, 55, 0.2), transparent)'
                }}
            />
        </motion.button>
    )
}

export default AnimatedButton
