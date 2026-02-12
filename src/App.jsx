import React, { useState, useEffect, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AccessibilityProvider } from './context/AccessibilityContext'
import LottiePreloader from './components/LottiePreloader'
import ParticleBackground from './components/ParticleBackground'
import WarMode from './components/WarMode'
import CommandPanel from './components/CommandPanel'
import Navbar from './components/Navbar'
import MissionOverlay from './components/MissionOverlay'
import ScanlineOverlay from './components/ScanlineOverlay'
import DynamicBackground from './components/DynamicBackground'
import useKonamiCode from './hooks/useKonamiCode'
import useMouseIdle from './hooks/useMouseIdle'
import Home from './pages/Home'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Profile from './pages/Profile'
import About from './pages/About'
import Contact from './pages/Contact'
import Missions from './pages/Missions'
import MissionDetails from './pages/MissionDetails'
import Dashboard from './pages/Dashboard'

function App() {
    const [loading, setLoading] = useState(true)
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [commandPanelOpen, setCommandPanelOpen] = useState(false)
    const [missionOverlayOpen, setMissionOverlayOpen] = useState(false)
    const [showRadarScan, setShowRadarScan] = useState(false)

    // Konami code detection for War Mode
    const { isActivated: warModeActive, deactivate: deactivateWarMode } = useKonamiCode()

    // Mouse idle detection for radar scan
    const isIdle = useMouseIdle(20000)

    useEffect(() => {
        // Check if user is logged in
        const user = localStorage.getItem('currentUser')
        if (user) {
            setIsAuthenticated(true)
        }

        // Professional 2-second preloader
        setTimeout(() => {
            setLoading(false)
        }, 2000)
    }, [])

    useEffect(() => {
        // Show radar scan when mouse is idle
        if (isIdle) {
            setShowRadarScan(true)
            setTimeout(() => setShowRadarScan(false), 3000)
        }
    }, [isIdle])

    // Handle ESC key for War Mode
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape' && warModeActive) {
                deactivateWarMode()
            }
        }
        window.addEventListener('keydown', handleEsc)
        return () => window.removeEventListener('keydown', handleEsc)
    }, [warModeActive, deactivateWarMode])

    // Handle M key for Mission Overlay
    useEffect(() => {
        const handleMKey = (e) => {
            if ((e.key === 'm' || e.key === 'M') && !missionOverlayOpen) {
                setMissionOverlayOpen(true)
            }
        }
        window.addEventListener('keydown', handleMKey)
        return () => window.removeEventListener('keydown', handleMKey)
    }, [missionOverlayOpen])



    // Mouse parallax for radar
    const [parallax, setParallax] = useState({ x: 0, y: 0 })

    useEffect(() => {
        const handleMouseMove = (e) => {
            const x = (e.clientX - window.innerWidth / 2) / 50
            const y = (e.clientY - window.innerHeight / 2) / 50
            setParallax({ x, y })
        }
        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    if (loading) {
        return <LottiePreloader />
    }

    return (
        <ThemeProvider>
            <AccessibilityProvider>
                <div className="relative bg-black text-white min-h-screen">
                    <Router>
                        {/* Global Navbar */}
                        <Navbar onLogoDoubleClick={() => setCommandPanelOpen(true)} />

                        {/* Global 3D Background - Behind Everything */}
                        <DynamicBackground />

                        {/* Scanline Overlay */}
                        <ScanlineOverlay />

                        {/* Particle Background */}
                        <ParticleBackground />

                        {/* War Mode Overlay */}
                        <WarMode isActive={warModeActive} onDeactivate={deactivateWarMode} />

                        {/* Command Panel */}
                        <CommandPanel isOpen={commandPanelOpen} onClose={() => setCommandPanelOpen(false)} />

                        {/* Mission Overlay */}
                        <MissionOverlay isOpen={missionOverlayOpen} onClose={() => setMissionOverlayOpen(false)} />

                        {/* Radar Scan Overlay - Always Visible */}
                        <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden">
                            {/* Radar Container - Scaled to Viewport Min Dimension (vmin) to ensure perfect circle */}
                            <div
                                className="relative w-[85vmin] h-[85vmin] rounded-full opacity-40 transition-transform duration-200 ease-out"
                                style={{ transform: `translate(${parallax.x}px, ${parallax.y}px)` }}
                            >
                                {/* Outer Ring */}
                                <div className="absolute inset-0 border border-neon-green/30 rounded-full" />
                                {/* Mid Ring */}
                                <div className="absolute inset-[25%] border border-neon-green/20 rounded-full" />
                                {/* Inner Ring */}
                                <div className="absolute inset-[50%] border border-neon-green/10 rounded-full" />

                                {/* Crosshairs */}
                                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-neon-green/5" />
                                <div className="absolute top-0 left-1/2 w-[1px] h-full bg-neon-green/5" />

                                {/* Sweep Line */}
                                <div className="absolute inset-0 animate-radar-sweep">
                                    <div className="absolute top-0 left-1/2 w-[2px] h-[50%] bg-gradient-to-t from-transparent to-neon-green/50 origin-bottom -translate-x-1/2" />
                                </div>

                                {/* Center Dot */}
                                <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-neon-green rounded-full transform -translate-x-1/2 -translate-y-1/2 shadow-[0_0_15px_#22c55e]" />
                            </div>
                        </div>

                        {/* Main Content with Navbar Padding */}
                        <main className="pt-16">
                            <Routes>
                                <Route path="/" element={<Home onLogoDoubleClick={() => setCommandPanelOpen(true)} />} />
                                <Route path="/signup" element={<Signup />} />
                                <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
                                <Route
                                    path="/profile"
                                    element={
                                        isAuthenticated ?
                                            <Profile setIsAuthenticated={setIsAuthenticated} /> :
                                            <Navigate to="/login" />
                                    }
                                />
                                <Route path="/about" element={<About />} />
                                <Route path="/contact" element={<Contact />} />
                                <Route path="/missions" element={<Missions />} />
                                <Route path="/missions/:id" element={<MissionDetails />} />
                                <Route path="/dashboard" element={<Dashboard />} />
                            </Routes>
                        </main>
                    </Router>
                </div>
            </AccessibilityProvider>
        </ThemeProvider>
    )
}

export default App
