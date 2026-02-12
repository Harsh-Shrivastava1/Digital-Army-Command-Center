import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import MagneticButton from './MagneticButton'

const MissionCTA = () => {
    return (
        <section className="relative py-32 overflow-hidden">
            {/* Background Accent */}
            <div className="absolute inset-0 bg-gradient-to-t from-accent/5 to-transparent pointer-events-none" />

            <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-6xl font-orbitron font-bold text-white mb-8">
                        READY TO <span className="text-accent text-transparent bg-clip-text bg-gradient-to-r from-accent to-white">COMMAND?</span>
                    </h2>
                    <p className="text-xl text-gray-400 font-rajdhani mb-12 max-w-2xl mx-auto">
                        Join the elite digital defense force. Your terminal is waiting.
                    </p>

                    <Link to="/signup">
                        <MagneticButton variant="primary" className="px-12 py-4 text-lg font-bold">
                            INITIALIZE SEQUENCE
                        </MagneticButton>
                    </Link>
                </motion.div>
            </div>
        </section>
    )
}

export default MissionCTA
