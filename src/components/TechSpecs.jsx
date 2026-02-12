import React from 'react'
import { motion } from 'framer-motion'

const TechSpecs = () => {
    const specs = [
        { name: 'Core Processor', value: 'Quantum Neural Net v4.2' },
        { name: 'Encryption', value: 'AES-4096 (Military Grade)' },
        { name: 'Latency', value: '< 1.2ms Global Average' },
        { name: 'Uptime', value: '99.9999% Guaranteed' },
        { name: 'Data Center', value: 'Decentralized Mesh Network' },
        { name: 'AI Model', value: 'Cortex-X Tactical' }
    ]

    return (
        <section className="relative py-24">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-orbitron font-bold text-white mb-6">
                            TECHNICAL <span className="text-accent">SPECIFICATIONS</span>
                        </h2>
                        <p className="text-gray-400 font-rajdhani mb-8 text-lg">
                            Our platform is built on bleeding-edge proprietary technology, ensuring verified supremacy in the digital battlefield.
                        </p>

                        <div className="grid grid-cols-1 gap-4">
                            {specs.map((spec, index) => (
                                <div key={index} className="flex justify-between items-center border-b border-white/10 pb-3">
                                    <span className="text-gray-500 font-mono text-sm uppercase">{spec.name}</span>
                                    <span className="text-white font-rajdhani font-bold">{spec.value}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-accent/20 blur-3xl opacity-20" />
                        <div className="border border-white/10 bg-black/40 backdrop-blur-md p-8 rounded-lg relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-2 h-2 bg-white" />
                            <div className="absolute top-0 right-0 w-2 h-2 bg-white" />
                            <div className="absolute bottom-0 left-0 w-2 h-2 bg-white" />
                            <div className="absolute bottom-0 right-0 w-2 h-2 bg-white" />

                            <h3 className="text-accent font-mono text-sm mb-4">SYSTEM_DIAGNOSTIC_OUTPUT</h3>
                            <div className="font-mono text-xs text-gray-400 space-y-2">
                                <p> INITIALIZING QUANTUM CORE...</p>
                                <p className="text-neon-green"> CORE STATUS: STABLE</p>
                                <p> LOADING NEURAL PATHWAYS...</p>
                                <p> CONNECTING TO GLOBAL MESH...</p>
                                <p className="text-neon-green"> CONNECTION ESTABLISHED</p>
                                <p> ENCRYPTION PROTOCOLS ACTIVE</p>
                                <p> SCANNING ALL SECTORS...</p>
                                <p className="animate-pulse">_</p>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    )
}

export default TechSpecs
