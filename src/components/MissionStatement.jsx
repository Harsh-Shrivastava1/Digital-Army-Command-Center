import React from 'react'
import { motion } from 'framer-motion'

const MissionStatement = () => {
    return (
        <section className="relative py-24 bg-black/40 border-y border-white/5">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="p-8 border border-white/5 rounded-2xl bg-gradient-to-b from-white/5 to-transparent relative overflow-hidden group"
                    >
                        <div className="absolute top-0 left-0 w-full h-1 bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                        <h3 className="text-2xl font-orbitron font-bold text-white mb-4">DETECT</h3>
                        <p className="text-gray-400 font-rajdhani">
                            Global surveillance matrix identifying anomalies in real-time across all digital sectors.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="p-8 border border-white/5 rounded-2xl bg-gradient-to-b from-white/5 to-transparent relative overflow-hidden group"
                    >
                        <div className="absolute top-0 left-0 w-full h-1 bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                        <h3 className="text-2xl font-orbitron font-bold text-white mb-4">ANALYZE</h3>
                        <p className="text-gray-400 font-rajdhani">
                            Quantum-powered processing to deconstruct threats and calculate optimal response vectors.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="p-8 border border-white/5 rounded-2xl bg-gradient-to-b from-white/5 to-transparent relative overflow-hidden group"
                    >
                        <div className="absolute top-0 left-0 w-full h-1 bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                        <h3 className="text-2xl font-orbitron font-bold text-white mb-4">NEUTRALIZE</h3>
                        <p className="text-gray-400 font-rajdhani">
                            Precision automated countermeasures deployed instantly to secure system integrity.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default MissionStatement
