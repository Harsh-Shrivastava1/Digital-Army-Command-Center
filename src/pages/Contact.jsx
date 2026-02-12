import React, { useState } from 'react'
import { motion } from 'framer-motion'
import AnimatedButton from '../components/AnimatedButton'
import GlassCard from '../components/GlassCard'
import RadarBackground from '../components/RadarBackground'

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    })
    const [sending, setSending] = useState(false)
    const [sent, setSent] = useState(false)

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setSending(true)

        // Simulate sending
        setTimeout(() => {
            setSending(false)
            setSent(true)
            setFormData({ name: '', email: '', message: '' })

            setTimeout(() => setSent(false), 5000)
        }, 2000)
    }

    return (
        <div className="min-h-screen bg-black text-white">
            <RadarBackground />

            <div className="min-h-screen px-4 pt-8 pb-12">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="text-center mb-12">
                            <h1 className="text-5xl md:text-6xl font-orbitron font-bold text-neon-green text-glow-green mb-4">
                                SECURE TRANSMISSION
                            </h1>
                            <p className="text-xl text-gray-300 font-rajdhani">
                                Establish encrypted communication with Command Center
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {/* Contact Form */}
                            <GlassCard>
                                <h2 className="text-2xl font-orbitron font-bold text-neon-green mb-6">
                                    Send Message
                                </h2>

                                {sent && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="mb-6 p-4 bg-neon-green/20 border border-neon-green rounded-lg"
                                    >
                                        <p className="text-neon-green font-rajdhani">
                                            ✓ Transmission successful! Message received by Command Center.
                                        </p>
                                    </motion.div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <label className="block text-neon-green font-rajdhani font-semibold mb-2">
                                            &gt; COMMANDER_NAME
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 bg-black/50 border-2 border-neon-green/30 rounded-lg text-white font-mono focus:border-neon-green focus:outline-none focus:glow-green transition-all"
                                            placeholder="Enter your name..."
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-neon-green font-rajdhani font-semibold mb-2">
                                            &gt; EMAIL_ADDRESS
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 bg-black/50 border-2 border-neon-green/30 rounded-lg text-white font-mono focus:border-neon-green focus:outline-none focus:glow-green transition-all"
                                            placeholder="commander@email.com"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-neon-green font-rajdhani font-semibold mb-2">
                                            &gt; MESSAGE_CONTENT
                                        </label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={6}
                                            className="w-full px-4 py-3 bg-black/50 border-2 border-neon-green/30 rounded-lg text-white font-mono focus:border-neon-green focus:outline-none focus:glow-green transition-all resize-none"
                                            placeholder="Type your message here..."
                                        />
                                    </div>

                                    <AnimatedButton
                                        type="submit"
                                        variant="primary"
                                        className="w-full"
                                        disabled={sending}
                                    >
                                        {sending ? (
                                            <span className="flex items-center justify-center">
                                                <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                                </svg>
                                                TRANSMITTING...
                                            </span>
                                        ) : (
                                            '&gt; SEND_TRANSMISSION'
                                        )}
                                    </AnimatedButton>
                                </form>
                            </GlassCard>

                            {/* Contact Information */}
                            <div className="space-y-6">
                                <GlassCard>
                                    <div className="flex items-start space-x-4">
                                        <div className="flex-shrink-0">
                                            <div className="w-12 h-12 bg-neon-green/20 border-2 border-neon-green rounded-lg flex items-center justify-center">
                                                <svg className="w-6 h-6 text-neon-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                </svg>
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-orbitron font-bold text-neon-green mb-2">
                                                Headquarters
                                            </h3>
                                            <p className="text-gray-300 font-rajdhani">
                                                Digital Army Command Center<br />
                                                Classified Location<br />
                                                Global Operations
                                            </p>
                                        </div>
                                    </div>
                                </GlassCard>

                                <GlassCard>
                                    <div className="flex items-start space-x-4">
                                        <div className="flex-shrink-0">
                                            <div className="w-12 h-12 bg-tactical-gold/20 border-2 border-tactical-gold rounded-lg flex items-center justify-center">
                                                <svg className="w-6 h-6 text-tactical-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                </svg>
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-orbitron font-bold text-tactical-gold mb-2">
                                                Email
                                            </h3>
                                            <p className="text-gray-300 font-rajdhani">
                                                command@digitalArmy.mil<br />
                                                support@digitalArmy.mil
                                            </p>
                                        </div>
                                    </div>
                                </GlassCard>

                                <GlassCard>
                                    <div className="flex items-start space-x-4">
                                        <div className="flex-shrink-0">
                                            <div className="w-12 h-12 bg-neon-green/20 border-2 border-neon-green rounded-lg flex items-center justify-center">
                                                <svg className="w-6 h-6 text-neon-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-orbitron font-bold text-neon-green mb-2">
                                                Operations Hours
                                            </h3>
                                            <p className="text-gray-300 font-rajdhani">
                                                24/7 Active Monitoring<br />
                                                Always Ready<br />
                                                Never Offline
                                            </p>
                                        </div>
                                    </div>
                                </GlassCard>

                                <GlassCard className="bg-neon-green/5">
                                    <h3 className="text-lg font-orbitron font-bold text-neon-green mb-3">
                                        Emergency Protocol
                                    </h3>
                                    <p className="text-gray-300 font-rajdhani text-sm">
                                        For urgent security matters, use the encrypted emergency channel.
                                        Response time: &lt; 5 minutes. All transmissions are monitored and logged.
                                    </p>
                                </GlassCard>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export default Contact
