import { useState, useEffect } from 'react'

export const useKonamiCode = () => {
    const [isActivated, setIsActivated] = useState(false)
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

    useEffect(() => {
        let currentIndex = 0

        const handleKeyDown = (e) => {
            const key = e.key

            if (key === konamiCode[currentIndex]) {
                currentIndex++

                if (currentIndex === konamiCode.length) {
                    setIsActivated(true)
                    currentIndex = 0
                }
            } else {
                currentIndex = 0
            }
        }

        window.addEventListener('keydown', handleKeyDown)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [])

    const deactivate = () => setIsActivated(false)

    return { isActivated, deactivate }
}

export default useKonamiCode
