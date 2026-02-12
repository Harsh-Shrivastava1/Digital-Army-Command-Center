import React from 'react'
import { motion } from 'framer-motion'
import GlassCard from '../components/GlassCard'

const About = () => {
    const values = [
        {
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            ),
            title: 'Integrity',
            description: 'We uphold the highest standards of honesty and ethical conduct in all operations.'
        },
        {
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
            ),
            title: 'Unity',
            description: 'Together we stand stronger, united in purpose and commitment to excellence.'
        },
        {
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            ),
            title: 'Innovation',
            description: 'We embrace cutting-edge technology and creative solutions to stay ahead.'
        },
        {
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
            ),
            title: 'Excellence',
            description: 'We strive for perfection in every mission, never settling for mediocrity.'
        }
    ]

    return (
        <div className="min-h-[calc(100vh-4rem)]">
            <div className="min-h-[calc(100vh-4rem)] px-6">
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-center mb-16"
                    >
                        <h1 className="text-5xl md:text-6xl font-orbitron font-bold text-neon-green text-glow-green mb-4">
                            ABOUT THE MISSION
                        </h1>
                        <p className="text-xl text-gray-300 font-rajdhani max-w-3xl mx-auto">
                            Defending the digital frontier with honor, courage, and unwavering commitment
                        </p>
                    </motion.div>

                    {/* Mission */}
                    <GlassCard className="mb-12">
                        <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0">
                                <div className="w-16 h-16 bg-neon-green/20 border-2 border-neon-green rounded-lg flex items-center justify-center">
                                    <svg className="w-8 h-8 text-neon-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                            </div>
                            <div>
                                <h2 className="text-3xl font-orbitron font-bold text-neon-green mb-4">Our Mission</h2>
                                <p className="text-gray-300 font-rajdhani text-lg leading-relaxed">
                                    To establish and maintain the most advanced digital defense network in the world,
                                    protecting critical infrastructure and empowering commanders with cutting-edge tools
                                    and technologies. We are committed to excellence, innovation, and the relentless
                                    pursuit of security in an ever-evolving digital landscape.
                                </p>
                            </div>
                        </div>
                    </GlassCard>

                    {/* Vision */}
                    <GlassCard className="mb-12">
                        <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0">
                                <div className="w-16 h-16 bg-tactical-gold/20 border-2 border-tactical-gold rounded-lg flex items-center justify-center">
                                    <svg className="w-8 h-8 text-tactical-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                </div>
                            </div>
                            <div>
                                <h2 className="text-3xl font-orbitron font-bold text-tactical-gold mb-4">Our Vision</h2>
                                <p className="text-gray-300 font-rajdhani text-lg leading-relaxed">
                                    To create a future where digital security is not just a service, but a fundamental
                                    right. We envision a world where every organization, regardless of size, has access
                                    to military-grade protection and where cyber threats are neutralized before they
                                    can cause harm. Through continuous innovation and unwavering dedication, we will
                                    lead the charge in securing the digital frontier.
                                </p>
                            </div>
                        </div>
                    </GlassCard>

                    {/* Core Values */}
                    <div>
                        <h2 className="text-4xl font-orbitron font-bold text-center text-neon-green mb-12">
                            Core Values
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {values.map((value, index) => (
                                <GlassCard key={index} delay={index * 0.1}>
                                    <div className="flex items-start space-x-4">
                                        <div className="flex-shrink-0 text-neon-green">
                                            {value.icon}
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-orbitron font-bold text-neon-green mb-2">
                                                {value.title}
                                            </h3>
                                            <p className="text-gray-300 font-rajdhani leading-relaxed">
                                                {value.description}
                                            </p>
                                        </div>
                                    </div>
                                </GlassCard>
                            ))}
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { value: '2026', label: 'Established' },
                            { value: '150+', label: 'Countries' },
                            { value: '10K+', label: 'Commanders' },
                            { value: '24/7', label: 'Support' }
                        ].map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center glass-card p-6"
                            >
                                <h3 className="text-3xl md:text-4xl font-orbitron font-bold text-tactical-gold mb-2">
                                    {stat.value}
                                </h3>
                                <p className="text-gray-400 font-rajdhani">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About
