import React, { createContext, useContext, useState, useEffect } from 'react'
import { getAccessibilitySettings, setAccessibilitySettings as saveSettings } from '../utils/localStorage'

const AccessibilityContext = createContext()

export const useAccessibility = () => {
    const context = useContext(AccessibilityContext)
    if (!context) {
        throw new Error('useAccessibility must be used within AccessibilityProvider')
    }
    return context
}

export const AccessibilityProvider = ({ children }) => {
    const [settings, setSettingsState] = useState(getAccessibilitySettings())

    useEffect(() => {
        // Apply font size
        document.body.classList.remove('font-size-small', 'font-size-medium', 'font-size-large')
        document.body.classList.add(`font-size-${settings.fontSize}`)

        // Apply high contrast
        if (settings.highContrast) {
            document.body.classList.add('high-contrast')
        } else {
            document.body.classList.remove('high-contrast')
        }
    }, [settings])

    const updateSettings = (newSettings) => {
        const updated = { ...settings, ...newSettings }
        setSettingsState(updated)
        saveSettings(updated)
    }

    const value = {
        ...settings,
        updateSettings,
        fontSizes: ['small', 'medium', 'large']
    }

    return (
        <AccessibilityContext.Provider value={value}>
            {children}
        </AccessibilityContext.Provider>
    )
}
