import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import AnimatedButton from '../components/AnimatedButton'
import GlassCard from '../components/GlassCard'
import RadarBackground from '../components/RadarBackground'
import { saveUser } from '../utils/localStorage'

const Signup = () => {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
        setError('')
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        // Validate
        if (!formData.username || !formData.email || !formData.password) {
            setError('All fields are required')
            setLoading(false)
            return
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters')
            setLoading(false)
            return
        }

        // Simulate loading
        setTimeout(() => {
            const result = saveUser(formData.username, formData.email, formData.password)

            if (result.success) {
                navigate('/login')
            } else {
                setError(result.message)
            }
            setLoading(false)
        }, 1500)
    }

    return (
        <div className="min-h-screen bg-black text-white">
            <Navbar />
            <RadarBackground />

            <div className="min-h-screen flex items-center justify-center px-4 pt-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md"
                >
                    <GlassCard>
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-orbitron font-bold text-neon-green text-glow-green mb-2">
                                MILITARY ENROLLMENT
                            </h1>
                            <p className="text-gray-400 font-rajdhani">Join the Digital Army Command Center</p>
                        </div>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="mb-6 p-4 bg-red-500/20 border border-red-500 rounded-lg"
                            >
                                <p className="text-red-400 font-rajdhani">{error}</p>
                            </motion.div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-neon-green font-rajdhani font-semibold mb-2">
                                    Commander Name
                                </label>
                                <input
                                    type="text"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-black/50 border-2 border-neon-green/30 rounded-lg text-white font-rajdhani focus:border-neon-green focus:outline-none focus:glow-green transition-all"
                                    placeholder="Enter your username"
                                />
                            </div>

                            <div>
                                <label className="block text-neon-green font-rajdhani font-semibold mb-2">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-black/50 border-2 border-neon-green/30 rounded-lg text-white font-rajdhani focus:border-neon-green focus:outline-none focus:glow-green transition-all"
                                    placeholder="commander@digitalArmy.mil"
                                />
                            </div>

                            <div>
                                <label className="block text-neon-green font-rajdhani font-semibold mb-2">
                                    Access Code
                                </label>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-black/50 border-2 border-neon-green/30 rounded-lg text-white font-rajdhani focus:border-neon-green focus:outline-none focus:glow-green transition-all"
                                    placeholder="Enter secure password"
                                />
                            </div>

                            <AnimatedButton
                                type="submit"
                                variant="primary"
                                className="w-full"
                                disabled={loading}
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center">
                                        <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        Processing Enrollment...
                                    </span>
                                ) : (
                                    'Complete Enrollment'
                                )}
                            </AnimatedButton>
                        </form>

                        <div className="mt-6 text-center">
                            <p className="text-gray-400 font-rajdhani">
                                Already enlisted?{' '}
                                <Link to="/login" className="text-neon-green hover:text-glow-green font-semibold">
                                    Access Terminal
                                </Link>
                            </p>
                        </div>
                    </GlassCard>
                </motion.div>
            </div>
        </div>
    )
}

export default Signup
