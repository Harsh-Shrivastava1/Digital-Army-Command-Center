import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

import { getCurrentUser, logout } from '../utils/localStorage'
import { isDemoUser, clearDemoFlag } from '../utils/demoUtils'
import { VARIANTS, DURATION } from '../utils/animationConstants'

const Navbar = ({ onLogoDoubleClick }) => {
    const location = useLocation()
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [showProfileDropdown, setShowProfileDropdown] = useState(false)

    const dropdownRef = useRef(null)

    useEffect(() => {
        setUser(getCurrentUser())
    }, [location])

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowProfileDropdown(false)
            }
        }

        if (showProfileDropdown) {
            document.addEventListener('mousedown', handleClickOutside)
        }

        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [showProfileDropdown])

    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/missions', label: 'Missions' },
        { path: '/dashboard', label: 'Dashboard' },
        { path: '/about', label: 'About' },
    ]

    const handleLogout = () => {
        logout()
        clearDemoFlag()
        setUser(null)
        setShowProfileDropdown(false)
        navigate('/')
    }

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* LEFT: Logo + Brand */}
                    <Link
                        to="/"
                        className="flex items-center space-x-3"
                        onDoubleClick={(e) => {
                            e.preventDefault()
                            onLogoDoubleClick && onLogoDoubleClick()
                        }}
                    >
                        <motion.div
                            whileHover={{ scale: 1.05, rotate: 5 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-10 h-10 bg-accent/20 border-2 border-accent rounded-lg flex items-center justify-center"
                        >
                            <span className="text-accent font-orbitron font-bold text-xl">D</span>
                        </motion.div>
                        <span className="text-accent font-orbitron font-bold text-lg hidden sm:block">
                            DIGITAL ARMY
                        </span>
                    </Link>

                    {/* CENTER: Main Navigation (Desktop) */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className="relative group"
                            >
                                <span
                                    className={`font-rajdhani font-semibold text-base transition-colors duration-300 ${location.pathname === link.path
                                        ? 'text-accent'
                                        : 'text-gray-300 hover:text-accent'
                                        }`}
                                >
                                    {link.label}
                                </span>
                                {/* Underline Animation */}
                                <motion.div
                                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent"
                                    initial={{ scaleX: 0 }}
                                    animate={{ scaleX: location.pathname === link.path ? 1 : 0 }}
                                    whileHover={{ scaleX: 1 }}
                                    transition={{ duration: 0.3 }}
                                />
                            </Link>
                        ))}
                    </div>

                    {/* RIGHT: Demo Badge + Avatar + Settings */}
                    <div className="flex items-center space-x-3">
                        {/* Demo Mode Badge */}
                        {isDemoUser() && (
                            <motion.span
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="hidden sm:flex px-3 py-1 bg-tactical-gold/20 border border-tactical-gold/50 
                                         rounded-full text-tactical-gold text-xs font-rajdhani 
                                         font-bold uppercase tracking-wide"
                            >
                                Demo
                            </motion.span>
                        )}



                        {/* User Section */}
                        {user ? (
                            <div className="relative" ref={dropdownRef}>
                                {/* Avatar Button */}
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                                    className="w-10 h-10 rounded-full bg-gradient-to-br from-accent/30 to-accent/10 border-2 border-accent flex items-center justify-center"
                                >
                                    <span className="text-accent font-orbitron font-bold text-sm">
                                        {user.username.charAt(0).toUpperCase()}
                                    </span>
                                </motion.button>

                                {/* Profile Dropdown */}
                                <AnimatePresence>
                                    {showProfileDropdown && (
                                        <motion.div
                                            {...VARIANTS.scaleIn}
                                            transition={{ duration: DURATION.fast }}
                                            className="absolute right-0 mt-2 w-56 glass-card p-2"
                                        >
                                            {/* User Info */}
                                            <div className="px-4 py-3 border-b border-white/10 mb-2">
                                                <p className="text-white font-orbitron font-bold text-sm">
                                                    {user.username}
                                                </p>
                                                <p className="text-gray-400 font-rajdhani text-xs truncate">
                                                    {user.email}
                                                </p>
                                            </div>

                                            {/* Menu Items */}
                                            <Link
                                                to="/profile"
                                                onClick={() => setShowProfileDropdown(false)}
                                            >
                                                <motion.div
                                                    whileHover={{ x: 4 }}
                                                    className="flex items-center gap-3 px-4 py-2 rounded text-gray-300 hover:bg-accent/10 hover:text-accent transition-colors cursor-pointer"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                    </svg>
                                                    <span className="font-rajdhani font-semibold">My Profile</span>
                                                </motion.div>
                                            </Link>

                                            <Link
                                                to="/dashboard"
                                                onClick={() => setShowProfileDropdown(false)}
                                            >
                                                <motion.div
                                                    whileHover={{ x: 4 }}
                                                    className="flex items-center gap-3 px-4 py-2 rounded text-gray-300 hover:bg-accent/10 hover:text-accent transition-colors cursor-pointer"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                                    </svg>
                                                    <span className="font-rajdhani font-semibold">Dashboard</span>
                                                </motion.div>
                                            </Link>

                                            <div className="border-t border-white/10 my-2" />

                                            <motion.button
                                                whileHover={{ x: 4 }}
                                                onClick={handleLogout}
                                                className="w-full flex items-center gap-3 px-4 py-2 rounded text-red-400 hover:bg-red-500/10 transition-colors"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                                </svg>
                                                <span className="font-rajdhani font-semibold">Logout</span>
                                            </motion.button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            <div className="hidden md:flex space-x-2">
                                <Link to="/login">
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="px-4 py-2 rounded-lg border border-accent text-accent hover:bg-accent/10 font-rajdhani font-semibold transition-all"
                                    >
                                        Login
                                    </motion.button>
                                </Link>
                                <Link to="/signup">
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="px-4 py-2 rounded-lg bg-accent text-black hover:bg-accent/80 font-rajdhani font-semibold transition-all"
                                    >
                                        Signup
                                    </motion.button>
                                </Link>
                            </div>
                        )}

                        {/* Mobile Menu Button */}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 rounded-lg border border-accent/30 hover:border-accent transition-all"
                        >
                            <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {mobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </motion.button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass-card mx-4 mb-4"
                    >
                        <div className="px-4 py-2 space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`block py-2 font-rajdhani font-semibold ${location.pathname === link.path ? 'text-accent' : 'text-gray-300'
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}

                            {user ? (
                                <>
                                    <Link
                                        to="/profile"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="block py-2 text-gray-300 font-rajdhani font-semibold"
                                    >
                                        Profile
                                    </Link>
                                    <button
                                        onClick={() => {
                                            handleLogout()
                                            setMobileMenuOpen(false)
                                        }}
                                        className="w-full text-left py-2 text-red-400 font-rajdhani font-semibold"
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        to="/login"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="block py-2 text-accent font-rajdhani font-semibold"
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        to="/signup"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="block py-2 text-accent font-rajdhani font-semibold"
                                    >
                                        Signup
                                    </Link>
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    )
}

export default Navbar
