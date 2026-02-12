import React, { createContext, useContext, useState, useEffect } from 'react'
import { getTheme, setTheme as saveTheme } from '../utils/localStorage'

const ThemeContext = createContext()

export const useTheme = () => {
    const context = useContext(ThemeContext)
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider')
    }
    return context
}

export const ThemeProvider = ({ children }) => {
    const [theme, setThemeState] = useState(getTheme())

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
    }, [theme])

    const setTheme = (newTheme) => {
        setThemeState(newTheme)
        saveTheme(newTheme)
    }

    const value = {
        theme,
        setTheme,
        themes: {
            'night-ops': 'Night Ops',
            'desert': 'Desert Mode',
            'stealth': 'Stealth Mode',
            'arctic': 'Arctic Mode'
        }
    }

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    )
}
