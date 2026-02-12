import React from 'react'
import { motion } from 'framer-motion'

const GlassCard = ({
    children,
    className = '',
    hover = true,
    delay = 0
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            whileHover={hover ? {
                scale: 1.02,
                boxShadow: '0 12px 48px 0 rgba(57, 255, 20, 0.3)'
            } : {}}
            className={`glass-card p-6 ${className}`}
        >
            {children}
        </motion.div>
    )
}

export default GlassCard
