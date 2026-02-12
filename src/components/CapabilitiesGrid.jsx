import React from 'react'
import { motion } from 'framer-motion'
import GlassCard from './GlassCard'

const CapabilitiesGrid = () => {
    const capabilities = [
        {
            title: "Cyber Warfare",
            description: "Advanced offensive and defensive digital operations capabilities.",
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.131A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.2-2.85.577-4.147l.104-.194c.48-1.558.12-2.58-.283-2.55-1.077 11.69-1.077 4.9.46-3.882.348" />
                </svg>
            )
        },
        {
            title: "Global Surveillance",
            description: "Real-time satellite and terrestrial monitoring network.",
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
            )
        },
        {
            title: "Predictive Intel",
            description: "AI-driven threat analysis and strategic forecasting.",
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
            )
        }
    ]

    return (
        <section className="relative py-24">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-3xl font-orbitron font-bold text-white mb-4">
                        SYSTEM CAPABILITIES
                    </h2>
                    <div className="w-24 h-1 bg-accent rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {capabilities.map((cap, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                        >
                            <GlassCard className="h-full p-8 hover:translate-y-[-5px] transition-transform duration-300 border border-white/10 hover:border-accent/40 group">
                                <div className="text-accent mb-6 group-hover:scale-110 transition-transform duration-300">
                                    {cap.icon}
                                </div>
                                <h3 className="text-xl font-orbitron font-bold text-white mb-4 group-hover:text-accent transition-colors">
                                    {cap.title}
                                </h3>
                                <p className="text-gray-400 font-rajdhani leading-relaxed">
                                    {cap.description}
                                </p>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default CapabilitiesGrid
