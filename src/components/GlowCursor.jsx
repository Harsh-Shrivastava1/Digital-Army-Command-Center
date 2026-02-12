import React, { useEffect, useRef } from 'react'

const GlowCursor = () => {
    const cursorRef = useRef(null)
    const trailRef = useRef([])

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (cursorRef.current) {
                cursorRef.current.style.left = `${e.clientX}px`
                cursorRef.current.style.top = `${e.clientY}px`
            }
        }

        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    return (
        <>
            <div
                ref={cursorRef}
                className="fixed w-8 h-8 pointer-events-none z-50 mix-blend-screen"
                style={{
                    background: 'radial-gradient(circle, rgba(57, 255, 20, 0.4), transparent)',
                    transform: 'translate(-50%, -50%)',
                    transition: 'left 0.1s, top 0.1s'
                }}
            />
        </>
    )
}

export default GlowCursor
