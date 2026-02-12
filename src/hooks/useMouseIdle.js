import { useState, useEffect, useRef } from 'react'

export const useMouseIdle = (timeout = 20000) => {
    const [isIdle, setIsIdle] = useState(false)
    const timerRef = useRef(null)

    useEffect(() => {
        const resetTimer = () => {
            setIsIdle(false)

            if (timerRef.current) {
                clearTimeout(timerRef.current)
            }

            timerRef.current = setTimeout(() => {
                setIsIdle(true)
            }, timeout)
        }

        const handleActivity = () => {
            resetTimer()
        }

        // Listen for mouse movement and clicks
        window.addEventListener('mousemove', handleActivity)
        window.addEventListener('mousedown', handleActivity)
        window.addEventListener('keydown', handleActivity)
        window.addEventListener('scroll', handleActivity)
        window.addEventListener('touchstart', handleActivity)

        // Start timer
        resetTimer()

        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current)
            }
            window.removeEventListener('mousemove', handleActivity)
            window.removeEventListener('mousedown', handleActivity)
            window.removeEventListener('keydown', handleActivity)
            window.removeEventListener('scroll', handleActivity)
            window.removeEventListener('touchstart', handleActivity)
        }
    }, [timeout])

    return isIdle
}

export default useMouseIdle
