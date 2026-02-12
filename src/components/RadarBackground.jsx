import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const RadarBackground = () => {
    const radarRef = useRef(null)
    const particlesRef = useRef([])

    useEffect(() => {
        // Radar sweep animation
        if (radarRef.current) {
            gsap.to(radarRef.current, {
                rotation: 360,
                duration: 4,
                repeat: -1,
                ease: 'none'
            })
        }

        // Particle animation
        particlesRef.current.forEach((particle, index) => {
            if (particle) {
                gsap.to(particle, {
                    y: -100,
                    opacity: 0,
                    duration: 3 + Math.random() * 2,
                    delay: Math.random() * 2,
                    repeat: -1,
                    ease: 'none'
                })
            }
        })
    }, [])

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
            {/* Tactical Grid */}
            <div className="absolute inset-0 tactical-grid opacity-10"></div>

            {/* Radar Circles */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="relative w-96 h-96">
                    <div className="absolute inset-0 border border-neon-green/10 rounded-full"></div>
                    <div className="absolute inset-8 border border-neon-green/10 rounded-full"></div>
                    <div className="absolute inset-16 border border-neon-green/10 rounded-full"></div>
                    <div className="absolute inset-24 border border-neon-green/10 rounded-full"></div>

                    {/* Radar Sweep */}
                    <div ref={radarRef} className="absolute inset-0">
                        <div className="absolute top-1/2 left-1/2 w-1 h-48 bg-gradient-to-t from-neon-green/30 to-transparent origin-bottom transform -translate-x-1/2"></div>
                    </div>
                </div>
            </div>

            {/* Floating Particles */}
            <div className="absolute inset-0">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        ref={el => particlesRef.current[i] = el}
                        className="absolute w-1 h-1 bg-neon-green rounded-full opacity-50"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${100 + Math.random() * 20}%`,
                        }}
                    />
                ))}
            </div>
        </div>
    )
}

export default RadarBackground
