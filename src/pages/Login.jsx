import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import Navbar from '../components/Navbar'
import AnimatedButton from '../components/AnimatedButton'
import GlassCard from '../components/GlassCard'
import RadarBackground from '../components/RadarBackground'
import { validateLogin, initializeDemoAccount } from '../utils/localStorage'
import { loadDemoData } from '../utils/demoUtils'

const Login = ({ setIsAuthenticated }) => {
    const navigate = useNavigate()
    const fingerprintRef = useRef(null)
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })
    const [loading, setLoading] = useState(false)
    const [scanning, setScanning] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        // Initialize demo account on component mount
        initializeDemoAccount()
    }, [])

    useEffect(() => {
        // Fingerprint scan animation
        if (scanning && fingerprintRef.current) {
            gsap.to(fingerprintRef.current, {
                scale: 1.1,
                opacity: 0.5,
                duration: 0.5,
                repeat: 3,
                yoyo: true,
                onComplete: () => setScanning(false)
            })
        }
    }, [scanning])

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
        setScanning(true)
        setError('')

        // Validate
        if (!formData.email || !formData.password) {
            setError('All fields are required')
            setLoading(false)
            setScanning(false)
            return
        }

        // Simulate fingerprint scan
        setTimeout(() => {
            const result = validateLogin(formData.email, formData.password)

            if (result.success) {
                setIsAuthenticated(true)
                navigate('/profile')
            } else {
                setError(result.message)
            }
            setLoading(false)
        }, 2000)
    }

    const handleDemoLogin = () => {
        setLoading(true)
        setScanning(true)

        // Load demo data
        setTimeout(() => {
            loadDemoData()
            setIsAuthenticated(true)
            // Redirect to dashboard
            navigate('/dashboard')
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
                                SECURE AUTHENTICATION
                            </h1>
                            <p className="text-gray-400 font-rajdhani">Military Access Terminal</p>
                        </div>

                        {/* Fingerprint Scanner */}
                        <div className="flex justify-center mb-8">
                            <div
                                ref={fingerprintRef}
                                className="w-24 h-24 border-4 border-neon-green rounded-full flex items-center justify-center"
                            >
                                <svg className="w-16 h-16 text-neon-green" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                                </svg>
                            </div>
                        </div>

                        {scanning && (
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-center text-neon-green font-orbitron mb-6"
                            >
                                Scanning biometric data...
                            </motion.p>
                        )}

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="mb-6 p-4 bg-red-500/20 border border-red-500 rounded-lg"
                            >
                                <p className="text-red-400 font-rajdhani">{error}</p>
                            </motion.div>
                        )}

                        {/* Demo Credentials */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="mb-6 p-4 bg-tactical-gold/10 border border-tactical-gold/50 rounded-lg"
                        >
                            <div className="flex items-start space-x-3">
                                <svg className="w-5 h-5 text-tactical-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                </svg>
                                <div className="flex-1">
                                    <p className="text-tactical-gold font-orbitron font-bold text-sm mb-2">Demo Credentials</p>
                                    <div className="space-y-1 text-xs font-rajdhani">
                                        <p className="text-gray-300">
                                            <span className="text-tactical-gold">Email:</span> demo@army.mil
                                        </p>
                                        <p className="text-gray-300">
                                            <span className="text-tactical-gold">Password:</span> demo123
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => {
                                            setFormData({
                                                email: 'demo@army.mil',
                                                password: 'demo123'
                                            })
                                        }}
                                        className="mt-3 text-xs text-tactical-gold hover:text-tactical-gold/80 font-rajdhani font-semibold underline"
                                    >
                                        Click to auto-fill
                                    </button>
                                </div>
                            </div>
                        </motion.div>

                        <form onSubmit={handleSubmit} className="space-y-6">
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
                                loading={loading}
                                className="w-full"
                            >
                                {loading ? 'AUTHENTICATING...' : 'ACCESS TERMINAL'}
                            </AnimatedButton>

                            {/* Demo Login Button */}
                            <button
                                type="button"
                                onClick={handleDemoLogin}
                                disabled={loading}
                                className="w-full px-6 py-3 border border-accent/30 rounded-lg
                                         text-accent hover:bg-accent/10 transition-all duration-300
                                         font-rajdhani font-semibold flex items-center justify-center gap-2
                                         disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                                Explore Demo Mode
                            </button>
                        </form>

                        <div className="mt-6 text-center">
                            <p className="text-gray-400 font-rajdhani">
                                New recruit?{' '}
                                <Link to="/signup" className="text-neon-green hover:text-glow-green font-semibold">
                                    Enlist Now
                                </Link>
                            </p>
                        </div>
                    </GlassCard>
                </motion.div>
            </div>
        </div>
    )
}

export default Login
