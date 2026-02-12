import { useState, useEffect, useRef } from 'react'

export const useTilt = (maxTilt = 15) => {
    const [tilt, setTilt] = useState({ x: 0, y: 0 })
    const elementRef = useRef(null)

    useEffect(() => {
        const element = elementRef.current
        if (!element) return

        const handleMouseMove = (e) => {
            const rect = element.getBoundingClientRect()
            const centerX = rect.left + rect.width / 2
            const centerY = rect.top + rect.height / 2

            const mouseX = e.clientX - centerX
            const mouseY = e.clientY - centerY

            const tiltX = (mouseY / (rect.height / 2)) * maxTilt
            const tiltY = (mouseX / (rect.width / 2)) * -maxTilt

            setTilt({ x: tiltX, y: tiltY })
        }

        const handleMouseLeave = () => {
            setTilt({ x: 0, y: 0 })
        }

        element.addEventListener('mousemove', handleMouseMove)
        element.addEventListener('mouseleave', handleMouseLeave)

        return () => {
            element.removeEventListener('mousemove', handleMouseMove)
            element.removeEventListener('mouseleave', handleMouseLeave)
        }
    }, [maxTilt])

    return { elementRef, tilt }
}

export default useTilt
