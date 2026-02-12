import React from 'react'
import { motion } from 'framer-motion'
import Globe from '../components/Globe'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

const AboutHero = () => {
    return (
        <section className="relative min-h-[60vh] flex items-center pt-20 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-block px-3 py-1 bg-accent/10 border border-accent/20 rounded-full text-accent text-xs font-bold tracking-widest mb-6">
                            SYSTEM CLASSIFICATION: TOP SECRET
                        </div>
                        <h1 className="text-5xl md:text-7xl font-orbitron font-bold text-white mb-6 leading-tight">
                            THE SHIELD OF THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-white">DIGITAL FRONTIER</span>
                        </h1>
                        <p className="text-xl text-gray-400 font-rajdhani max-w-xl leading-relaxed">
                            An advanced tactical command interface designed for next-generation cyber-defense operations. We monitor, analyze, and neutralize threats before they manifest.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="h-[400px] w-full relative"
                    >
                        <div className="absolute inset-0 bg-accent/5 blur-3xl rounded-full" />
                        <Canvas camera={{ position: [0, 0, 2.5] }}>
                            <ambientLight intensity={0.5} />
                            <pointLight position={[10, 10, 10]} intensity={1} />
                            <Globe />
                            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
                        </Canvas>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default AboutHero
