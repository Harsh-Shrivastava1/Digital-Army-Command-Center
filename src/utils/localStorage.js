// Save user during signup
export const saveUser = (username, email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]')

    // Check if user already exists
    if (users.find(u => u.email === email)) {
        return { success: false, message: 'User already exists' }
    }

    const newUser = {
        id: Date.now(),
        username,
        email,
        password, // In production, this should be hashed
        createdAt: new Date().toISOString(),
        profile: {
            rank: 'Private',
            bio: '',
            socialLinks: {
                linkedin: '',
                instagram: '',
                facebook: '',
                twitter: ''
            },
            profileImage: ''
        }
    }

    users.push(newUser)
    localStorage.setItem('users', JSON.stringify(users))

    return { success: true, message: 'User registered successfully' }
}

// Initialize demo account
export const initializeDemoAccount = () => {
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const demoEmail = 'demo@army.mil'

    // Check if demo account already exists
    if (!users.find(u => u.email === demoEmail)) {
        const demoUser = {
            id: 1000,
            username: 'DemoCommander',
            email: demoEmail,
            password: 'demo123',
            createdAt: new Date().toISOString(),
            profile: {
                rank: 'Captain',
                bio: 'Demo account for testing the Digital Army Command Center',
                socialLinks: {
                    linkedin: '',
                    instagram: '',
                    facebook: '',
                    twitter: ''
                },
                profileImage: ''
            }
        }

        users.push(demoUser)
        localStorage.setItem('users', JSON.stringify(users))
    }
}

// Validate login
export const validateLogin = (email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const user = users.find(u => u.email === email && u.password === password)

    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user))
        return { success: true, user }
    }

    return { success: false, message: 'Invalid credentials' }
}

// Get current user
export const getCurrentUser = () => {
    const user = localStorage.getItem('currentUser')
    return user ? JSON.parse(user) : null
}

// Update user profile
export const updateProfile = (profileData) => {
    const currentUser = getCurrentUser()
    if (!currentUser) return { success: false, message: 'No user logged in' }

    // Ensure profile exists with default values
    const defaultProfile = {
        rank: 'Private',
        bio: '',
        socialLinks: {
            linkedin: '',
            instagram: '',
            facebook: '',
            twitter: ''
        },
        profileImage: ''
    }

    // Update current user
    const updatedUser = {
        ...currentUser,
        profile: {
            ...(currentUser.profile || defaultProfile),
            ...profileData
        }
    }

    // Update in users array
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const userIndex = users.findIndex(u => u.id === currentUser.id)
    if (userIndex !== -1) {
        users[userIndex] = updatedUser
        localStorage.setItem('users', JSON.stringify(users))
        localStorage.setItem('currentUser', JSON.stringify(updatedUser))
        return { success: true, user: updatedUser }
    }

    return { success: false, message: 'User not found' }
}

// Logout
export const logout = () => {
    localStorage.removeItem('currentUser')
}

// Theme management
export const getTheme = () => {
    return localStorage.getItem('theme') || 'night-ops'
}

export const setTheme = (theme) => {
    localStorage.setItem('theme', theme)
}

// Accessibility settings
export const getAccessibilitySettings = () => {
    const settings = localStorage.getItem('accessibilitySettings')
    return settings ? JSON.parse(settings) : {
        fontSize: 'medium',
        highContrast: false
    }
}

export const setAccessibilitySettings = (settings) => {
    localStorage.setItem('accessibilitySettings', JSON.stringify(settings))
}
