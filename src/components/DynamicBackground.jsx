import React from 'react'
import { useLocation } from 'react-router-dom'
import Global3DBackground from './Global3DBackground'

const DynamicBackground = () => {
    const location = useLocation()

    const getSceneFromPath = (pathname) => {
        if (pathname === '/') return 'home'
        if (pathname.startsWith('/profile')) return 'profile'
        if (pathname.startsWith('/missions')) return 'missions'
        if (pathname.startsWith('/dashboard')) return 'dashboard'
        if (pathname.startsWith('/about')) return 'about'
        return 'home'
    }

    const currentScene = getSceneFromPath(location.pathname)

    return <Global3DBackground scene={currentScene} />
}

export default DynamicBackground
