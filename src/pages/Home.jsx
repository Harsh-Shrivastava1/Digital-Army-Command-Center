import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Sphere } from '@react-three/drei'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MagneticButton from '../components/MagneticButton'
import GlassCard from '../components/GlassCard'
import GlowCursor from '../components/GlowCursor'
import SystemStatusStrip from '../components/SystemStatusStrip'
import TacticalGrid from '../components/TacticalGrid'
import SystemLog from '../components/SystemLog'
import TacticalOverview from '../components/TacticalOverview'
import CapabilitiesGrid from '../components/CapabilitiesGrid'
import ActivityFeed from '../components/ActivityFeed'
import MissionCTA from '../components/MissionCTA'
import { getActiveMission, getMissionCount } from '../utils/missionUtils'
import { getUserXP, getRank } from '../utils/xpUtils'
import { DURATION, STAGGER } from '../utils/animationConstants'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

const Globe = () => {
    return (
        <Sphere args={[1, 32, 32]}>
            <meshStandardMaterial
                color="#0a3d0a"
                wireframe
                emissive="#39ff14"
                emissiveIntensity={0.15}
                transparent
                opacity={0.6}
            />
        </Sphere>
    )
}

const Home = ({ onLogoDoubleClick }) => {
    const [activeMission, setActiveMission] = useState(null)
    const [missionCount, setMissionCount] = useState(0)
    const [userRank, setUserRank] = useState(null)
    const [userXP, setUserXP] = useState(0)

    const cardsRef = useRef(null)
    const heroRef = useRef(null)

    useEffect(() => {
        // Load mission data
        const mission = getActiveMission()
        const count = getMissionCount()
        const xp = getUserXP()
        const rank = getRank(xp)

        setActiveMission(mission)
        setMissionCount(count)
        setUserXP(xp)
        setUserRank(rank)

        // GSAP Scroll-triggered animations for cards
        if (cardsRef.current) {
            const cards = cardsRef.current.querySelectorAll('.command-card')

            gsap.fromTo(
                cards,
                {
                    opacity: 0,
                    y: 50,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: DURATION.medium,
                    stagger: STAGGER.normal,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: cardsRef.current,
                        start: 'top 80%',
                        end: 'bottom 20%',
                        toggleActions: 'play none none reverse',
                    },
                }
            )
        }

        // Cleanup
        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill())
        }
    }, [])

    return (
        <div className="min-h-[calc(100vh-4rem)] relative">
            <GlowCursor />
            <TacticalGrid />
            <SystemStatusStrip />

            {/* Hero Section - 2 Column Layout */}
            {/* Hero Section - 2 Column Layout */}
            <section className="relative min-h-[calc(100vh-4rem)] flex items-start pt-32">
                <div className="max-w-7xl mx-auto px-6 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        {/* Left Column - Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="space-y-8"
                        >
                            {/* Label */}
                            <div>
                                <p className="text-xs uppercase tracking-widest text-accent/70 font-rajdhani mb-6">
                                    DIGITAL ARMY SYSTEM
                                </p>

                                {/* Heading */}
                                <h1 className="text-5xl md:text-6xl font-orbitron font-bold text-white mb-4" style={{ textShadow: '0 0 10px rgba(57, 255, 20, 0.1)' }}>
                                    Command Center
                                </h1>

                                {/* Tagline */}
                                <p className="text-lg text-gray-400 max-w-md font-rajdhani">
                                    Defending the Digital Frontier
                                </p>
                            </div>

                            {/* Buttons */}
                            <div className="flex flex-row gap-4">
                                <Link to="/signup">
                                    <MagneticButton variant="primary" className="px-6 py-3">
                                        Join Mission
                                    </MagneticButton>
                                </Link>
                                <Link to="/login">
                                    <MagneticButton variant="outline" className="px-6 py-3">
                                        Access Terminal
                                    </MagneticButton>
                                </Link>
                            </div>
                        </motion.div>

                        {/* Right Column - Visual */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative h-[500px] hidden lg:block"
                        >
                            {/* 3D Globe */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-full h-full">
                                    <Canvas camera={{ position: [0, 0, 3] }}>
                                        <ambientLight intensity={0.4} />
                                        <pointLight position={[10, 10, 10]} intensity={0.8} />
                                        <Globe />
                                        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.3} />
                                    </Canvas>
                                </div>
                            </div>


                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Tactical Data Strip - Replaces Quick Overview */}
            <TacticalOverview />

            {/* About Section */}
            <section className="relative py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center max-w-3xl mx-auto"
                    >
                        <h2 className="text-4xl font-orbitron font-bold text-white mb-6">
                            Elite Military Operations
                        </h2>
                        <p className="text-lg text-gray-400 mb-8 font-rajdhani leading-relaxed">
                            Join the ranks of elite digital soldiers. Execute strategic missions,
                            earn experience points, unlock achievements, and rise through the military ranks.
                            Your command center awaits.
                        </p>
                        <Link to="/about">
                            <MagneticButton variant="outline" className="px-6 py-3">
                                Learn More
                            </MagneticButton>
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div >
    )
}

export default Home
