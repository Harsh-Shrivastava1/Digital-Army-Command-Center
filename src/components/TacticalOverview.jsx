import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { getUserXP, getRank } from '../utils/xpUtils'
import { getActiveMission } from '../utils/missionUtils'
import { getCurrentUser } from '../utils/localStorage'

const CountUp = ({ end, duration = 2, suffix = '' }) => {
    const [count, setCount] = useState(0)

    useEffect(() => {
        let startTime
        let animationFrame

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp
            const progress = timestamp - startTime
            const percentage = Math.min(progress / (duration * 1000), 1)

            setCount(Math.floor(end * percentage))

            if (percentage < 1) {
                animationFrame = requestAnimationFrame(animate)
            }
        }

        animationFrame = requestAnimationFrame(animate)
        return () => cancelAnimationFrame(animationFrame)
    }, [end, duration])

    return <>{count}{suffix}</>
}

const TacticalOverview = () => {
    const [user, setUser] = useState(null)
    const [rank, setRank] = useState(null)
    const [mission, setMission] = useState(null)

    useEffect(() => {
        const currentUser = getCurrentUser()
        if (currentUser) {
            setUser(currentUser)
            setRank(getRank(currentUser.xp || 0))
            setMission(getActiveMission())
        }
    }, [])

    const cards = [
        {
            label: 'ACTIVE MISSIONS',
            val: mission ? 1 : 0,
            sub: mission ? 'OPERATION ACTIVE' : 'NO ACTIVE OPS',
            color: 'text-neon-green',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            )
        },
        {
            label: 'RANK STATUS',
            val: user?.xp || 0,
            suffix: ' XP',
            sub: rank?.name || 'UNRANKED',
            color: 'text-yellow-400',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            )
        },
        {
            label: 'THREAT LEVEL',
            val: 3,
            sub: 'DEFCON 4',
            color: 'text-blue-400',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
            )
        },
        {
            label: 'NETWORK STATUS',
            val: 98,
            suffix: '%',
            sub: 'SECURE',
            color: 'text-neon-green',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            )
        },
    ]

    return (
        <section className="relative -mt-20 mb-20 z-10">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {cards.map((card, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-black/60 backdrop-blur-md border border-white/10 p-5 rounded-lg hover:border-accent/30 transition-colors group"
                        >
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-[10px] font-rajdhani font-bold text-gray-500 tracking-widest">{card.label}</h3>
                                <div className={`text-white/20 group-hover:text-white transition-colors`}>{card.icon}</div>
                            </div>
                            <div className={`text-3xl font-orbitron font-bold mb-1 ${card.color}`}>
                                <CountUp end={card.val} suffix={card.suffix} />
                            </div>
                            <div className="text-xs font-rajdhani text-gray-400">
                                {card.sub}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default TacticalOverview
