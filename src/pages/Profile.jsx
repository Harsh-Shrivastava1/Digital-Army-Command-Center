import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { getCurrentUser, logout, updateProfile } from '../utils/localStorage'
import { getActiveMission, completeMission } from '../utils/missionUtils'
import { getAllAchievements, getUnlockedAchievements } from '../utils/achievementUtils'
import { getRank } from '../utils/xpUtils'
import { VARIANTS, DURATION } from '../utils/animationConstants'

const Profile = () => {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [activeMission, setActiveMission] = useState(null)
    const [achievements, setAchievements] = useState([])
    const [rank, setRank] = useState(null)
    const [isEditing, setIsEditing] = useState(false)
    const [editForm, setEditForm] = useState({
        bio: '',
        socialLinks: {
            linkedin: '',
            instagram: '',
            twitter: '',
            github: ''
        }
    })

    useEffect(() => {
        const currentUser = getCurrentUser()
        if (currentUser) {
            setUser(currentUser)

            // Initialize edit form with current data
            const profile = currentUser.profile || {}
            setEditForm({
                bio: profile.bio || '',
                socialLinks: {
                    linkedin: profile.socialLinks?.linkedin || '',
                    instagram: profile.socialLinks?.instagram || '',
                    twitter: profile.socialLinks?.twitter || '',
                    github: profile.socialLinks?.github || ''
                }
            })

            // Set rank
            const userRank = getRank(currentUser.xp || 0)
            setRank(userRank)

            // Load active mission
            const mission = getActiveMission()
            setActiveMission(mission)

            // Load achievements
            const allAchievements = getAllAchievements()
            const unlockedIds = getUnlockedAchievements()
            const userAchievements = allAchievements.filter(a => unlockedIds.includes(a.id))
            setAchievements(userAchievements)
        } else {
            navigate('/login')
        }
    }, [navigate])

    const handleLogout = () => {
        logout()
        navigate('/')
    }

    const handleSaveProfile = () => {
        const result = updateProfile(editForm)
        if (result.success) {
            setUser(result.user)
            setIsEditing(false)
        } else {
            alert('Failed to update profile')
        }
    }

    if (!user) return null

    const profile = user.profile || {
        rank: 'Private',
        bio: '',
        socialLinks: {},
        profileImage: ''
    }

    // Calculate stats
    const missionsCompleted = user.missionsCompleted || 0
    const totalMissions = 50 // Example total
    const completionRate = Math.round((missionsCompleted / totalMissions) * 100)
    const xpProgress = ((user.xp || 0) % 1000) / 10 // Progress to next rank

    return (
        <div className="min-h-[calc(100vh-4rem)]">
            <div className="relative px-6">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <h1 className="text-4xl md:text-5xl font-orbitron font-bold text-accent mb-2">
                            COMMANDER PROFILE
                        </h1>
                        <p className="text-gray-400 font-rajdhani text-lg">
                            Military Personnel Record
                        </p>
                    </motion.div>

                    {/* 3-Column Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        {/* LEFT: Identity Panel */}
                        <motion.div
                            {...VARIANTS.fadeUp}
                            transition={{ duration: DURATION.medium, delay: 0.1 }}
                            className="lg:col-span-3"
                        >
                            <div className="glass-card p-6 border border-accent/30">
                                {/* Avatar */}
                                <motion.div
                                    whileHover={{ scale: 1.05, rotateY: 5 }}
                                    transition={{ duration: 0.3 }}
                                    className="relative mb-6"
                                >
                                    <div className="w-32 h-32 mx-auto rounded-lg bg-gradient-to-br from-accent/30 to-accent/10 border-2 border-accent flex items-center justify-center overflow-hidden">
                                        {profile.profileImage ? (
                                            <img src={profile.profileImage} alt="Profile" className="w-full h-full object-cover" />
                                        ) : (
                                            <span className="text-accent font-orbitron font-bold text-5xl">
                                                {user.username.charAt(0).toUpperCase()}
                                            </span>
                                        )}
                                    </div>
                                    {/* Status Indicator */}
                                    <motion.div
                                        animate={{ scale: [1, 1.2, 1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        className="absolute bottom-0 right-1/4 w-4 h-4 bg-green-500 rounded-full border-2 border-black"
                                    />
                                </motion.div>

                                {/* Rank Badge */}
                                <div className="text-center mb-6">
                                    <p className="text-xs text-gray-500 font-rajdhani uppercase mb-1">Rank</p>
                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        className={`inline-block px-4 py-2 rounded-lg border-2 ${rank?.color || 'border-gray-500'} bg-black/50`}
                                    >
                                        <p className={`font-orbitron font-bold text-lg ${rank?.color || 'text-gray-500'}`}>
                                            {rank?.name || 'RECRUIT'}
                                        </p>
                                    </motion.div>
                                </div>

                                {/* Status Badge */}
                                <div className="text-center mb-6">
                                    <p className="text-xs text-gray-500 font-rajdhani uppercase mb-2">Status</p>
                                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/20 border border-green-500/50 rounded-full">
                                        <motion.div
                                            animate={{ opacity: [1, 0.3, 1] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                            className="w-2 h-2 bg-green-500 rounded-full"
                                        />
                                        <span className="text-green-500 font-rajdhani text-sm font-bold">ACTIVE</span>
                                    </div>
                                </div>

                                {/* ID Number */}
                                <div className="text-center mb-6 pb-6 border-b border-white/10">
                                    <p className="text-xs text-gray-500 font-rajdhani uppercase mb-1">ID Number</p>
                                    <p className="text-accent font-mono text-sm">
                                        #{user.id || Math.random().toString(36).substr(2, 9).toUpperCase()}
                                    </p>
                                </div>

                                {/* XP Progress */}
                                <div className="mb-6">
                                    <div className="flex justify-between items-center mb-2">
                                        <p className="text-xs text-gray-500 font-rajdhani uppercase">Experience</p>
                                        <p className="text-accent font-rajdhani text-sm font-bold">{user.xp || 0} XP</p>
                                    </div>
                                    <div className="h-2 bg-black/50 rounded-full overflow-hidden border border-accent/30">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${xpProgress}%` }}
                                            transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
                                            className="h-full bg-gradient-to-r from-accent-dark to-accent"
                                        />
                                    </div>
                                    <p className="text-xs text-gray-500 font-rajdhani mt-1 text-right">
                                        {Math.round(xpProgress)}% to next rank
                                    </p>
                                </div>

                                {/* Achievement Icons */}
                                <div>
                                    <p className="text-xs text-gray-500 font-rajdhani uppercase mb-3">Top Achievements</p>
                                    <div className="grid grid-cols-3 gap-2">
                                        {achievements.slice(0, 6).map((achievement, index) => (
                                            <motion.div
                                                key={achievement.id}
                                                whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(57, 255, 20, 0.5)' }}
                                                className="aspect-square bg-black/50 border border-accent/30 rounded-lg flex items-center justify-center cursor-pointer"
                                                title={achievement.name}
                                            >
                                                <span className="text-2xl">{achievement.icon || '🏆'}</span>
                                            </motion.div>
                                        ))}
                                        {achievements.length === 0 && (
                                            <div className="col-span-3 text-center py-4">
                                                <p className="text-gray-600 text-xs font-rajdhani">No achievements yet</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* CENTER: Commander Info Display */}
                        <motion.div
                            {...VARIANTS.fadeUp}
                            transition={{ duration: DURATION.medium, delay: 0.2 }}
                            className="lg:col-span-6"
                        >
                            <div className="glass-card p-8 border border-accent/30">
                                <h2 className="text-2xl font-orbitron font-bold text-white mb-6 pb-4 border-b border-white/10">
                                    COMMANDER INFORMATION
                                </h2>

                                <div className="space-y-6">
                                    {/* Username */}
                                    <div>
                                        <p className="text-xs text-gray-500 font-rajdhani uppercase mb-2">Username</p>
                                        <p className="text-2xl font-orbitron font-bold text-white">{user.username}</p>
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <p className="text-xs text-gray-500 font-rajdhani uppercase mb-2">Email Address</p>
                                        <p className="text-lg text-gray-300 font-rajdhani">{user.email}</p>
                                    </div>

                                    {/* Bio & Social - Editable */}
                                    {isEditing ? (
                                        <div className="space-y-6 animate-fade-in">
                                            {/* Bio Edit */}
                                            <div>
                                                <label className="block text-xs text-gray-500 font-rajdhani uppercase mb-2">Biography</label>
                                                <textarea
                                                    value={editForm.bio}
                                                    onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                                                    className="w-full bg-black/50 border border-accent/30 rounded-lg p-3 text-white focus:border-accent focus:outline-none h-32 resize-none font-rajdhani text-sm"
                                                    placeholder="Enter your commander biography..."
                                                />
                                            </div>

                                            {/* Social Edit */}
                                            <div>
                                                <label className="block text-xs text-gray-500 font-rajdhani uppercase mb-3">Social Uplinks</label>
                                                <div className="space-y-3">
                                                    {Object.keys(editForm.socialLinks).map(platform => (
                                                        <div key={platform} className="flex items-center gap-3">
                                                            <div className="w-10 h-10 bg-accent/10 border border-accent/20 rounded flex items-center justify-center shrink-0">
                                                                <span className="text-accent text-xs font-bold font-orbitron">
                                                                    {platform.charAt(0).toUpperCase()}
                                                                </span>
                                                            </div>
                                                            <div className="flex-1">
                                                                <p className="text-[10px] text-gray-500 font-rajdhani uppercase mb-1">{platform}</p>
                                                                <input
                                                                    type="text"
                                                                    placeholder={`Enter ${platform} URL`}
                                                                    value={editForm.socialLinks[platform]}
                                                                    onChange={(e) => setEditForm({
                                                                        ...editForm,
                                                                        socialLinks: { ...editForm.socialLinks, [platform]: e.target.value }
                                                                    })}
                                                                    className="w-full bg-black/50 border border-gray-700 rounded px-3 py-2 text-sm text-white focus:border-accent focus:outline-none font-rajdhani"
                                                                />
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Actions */}
                                            <div className="flex gap-3 pt-2">
                                                <button
                                                    onClick={handleSaveProfile}
                                                    className="flex-1 bg-accent text-black font-bold py-3 rounded-lg hover:bg-accent/80 transition-colors font-orbitron text-sm tracking-widest"
                                                >
                                                    SAVE CHANGES
                                                </button>
                                                <button
                                                    onClick={() => setIsEditing(false)}
                                                    className="flex-1 bg-transparent border border-gray-600 text-gray-400 font-bold py-3 rounded-lg hover:bg-white/5 hover:text-white transition-colors font-orbitron text-sm tracking-widest"
                                                >
                                                    CANCEL
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            {/* Bio */}
                                            <div>
                                                <div className="flex justify-between items-center mb-2">
                                                    <p className="text-xs text-gray-500 font-rajdhani uppercase">Biography</p>
                                                    <button
                                                        onClick={() => setIsEditing(true)}
                                                        className="text-xs text-accent hover:text-white transition-colors font-orbitron tracking-wider"
                                                    >
                                                        EDIT PROFILE
                                                    </button>
                                                </div>
                                                <p className="text-base text-gray-300 font-rajdhani leading-relaxed">
                                                    {profile.bio || 'No biography provided. A mysterious commander who lets their actions speak louder than words.'}
                                                </p>
                                            </div>

                                            {/* Social Links */}
                                            <div>
                                                <p className="text-xs text-gray-500 font-rajdhani uppercase mb-3 mt-6">Communication Channels</p>
                                                <div className="grid grid-cols-2 gap-3">
                                                    {Object.entries(profile.socialLinks || {}).map(([platform, link]) => (
                                                        link && (
                                                            <motion.a
                                                                key={platform}
                                                                href={link}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                whileHover={{ scale: 1.02, x: 4 }}
                                                                className="flex items-center gap-3 px-4 py-3 bg-black/50 border border-accent/20 rounded-lg hover:border-accent/50 transition-colors group"
                                                            >
                                                                <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center group-hover:bg-accent group-hover:text-black transition-colors">
                                                                    <span className="text-accent text-sm font-bold group-hover:text-black">
                                                                        {platform.charAt(0).toUpperCase()}
                                                                    </span>
                                                                </div>
                                                                <div className="flex-1 min-w-0">
                                                                    <p className="text-xs text-gray-500 font-rajdhani uppercase">{platform}</p>
                                                                    <p className="text-sm text-white font-rajdhani truncate">{link.replace(/^https?:\/\/(www\.)?/, '')}</p>
                                                                </div>
                                                            </motion.a>
                                                        )
                                                    ))}
                                                    {Object.values(profile.socialLinks || {}).every(link => !link) && (
                                                        <div className="col-span-2 text-center py-6 border border-dashed border-gray-800 rounded-lg">
                                                            <p className="text-gray-600 font-rajdhani text-sm">No communication channels configured.</p>
                                                            <button
                                                                onClick={() => setIsEditing(true)}
                                                                className="text-accent text-xs mt-2 hover:underline"
                                                            >
                                                                Add Social Links
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </>
                                    )}

                                    {/* Stats Grid */}
                                    <div className="pt-6 border-t border-white/10">
                                        <p className="text-xs text-gray-500 font-rajdhani uppercase mb-4">Performance Metrics</p>
                                        <div className="grid grid-cols-3 gap-4">
                                            <div className="text-center p-4 bg-black/50 border border-accent/20 rounded-lg">
                                                <p className="text-3xl font-orbitron font-bold text-accent mb-1">{user.xp || 0}</p>
                                                <p className="text-xs text-gray-500 font-rajdhani uppercase">Total XP</p>
                                            </div>
                                            <div className="text-center p-4 bg-black/50 border border-accent/20 rounded-lg">
                                                <p className="text-3xl font-orbitron font-bold text-accent mb-1">{missionsCompleted}</p>
                                                <p className="text-xs text-gray-500 font-rajdhani uppercase">Completed</p>
                                            </div>
                                            <div className="text-center p-4 bg-black/50 border border-accent/20 rounded-lg">
                                                <p className="text-3xl font-orbitron font-bold text-accent mb-1">{completionRate}%</p>
                                                <p className="text-xs text-gray-500 font-rajdhani uppercase">Success Rate</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* RIGHT: Activity Panel */}
                        <motion.div
                            {...VARIANTS.fadeUp}
                            transition={{ duration: DURATION.medium, delay: 0.3 }}
                            className="lg:col-span-3 space-y-6"
                        >
                            {/* Active Mission */}
                            <div className="glass-card p-6 border border-accent/30">
                                <h3 className="text-sm font-orbitron font-bold text-accent mb-4 uppercase">Active Mission</h3>
                                {activeMission ? (
                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        className="bg-black/50 border border-accent/20 rounded-lg p-4"
                                    >
                                        <p className="text-white font-rajdhani font-bold mb-2">{activeMission.name}</p>
                                        <p className="text-xs text-gray-500 font-rajdhani mb-3">{activeMission.description}</p>
                                        <div className="flex items-center justify-between">
                                            <span className={`text-xs px-2 py-1 rounded ${activeMission.difficulty === 'Easy' ? 'bg-green-500/20 text-green-500' :
                                                activeMission.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-500' :
                                                    'bg-red-500/20 text-red-500'
                                                }`}>
                                                {activeMission.difficulty}
                                            </span>
                                            <span className="text-accent font-rajdhani text-sm">+{activeMission.xpReward} XP</span>
                                        </div>
                                    </motion.div>
                                ) : (
                                    <div className="text-center py-6">
                                        <p className="text-gray-600 font-rajdhani text-sm mb-3">No active mission</p>
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => navigate('/missions')}
                                            className="px-4 py-2 bg-accent/20 border border-accent rounded-lg text-accent font-rajdhani font-bold text-sm hover:bg-accent/30 transition-colors"
                                        >
                                            Browse Missions
                                        </motion.button>
                                    </div>
                                )}
                            </div>

                            {/* Missions Completed */}
                            <div className="glass-card p-6 border border-accent/30">
                                <h3 className="text-sm font-orbitron font-bold text-accent mb-4 uppercase">Mission Record</h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <p className="text-xs text-gray-500 font-rajdhani uppercase">Completed</p>
                                        <p className="text-2xl font-orbitron font-bold text-white">{missionsCompleted}</p>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <p className="text-xs text-gray-500 font-rajdhani uppercase">In Progress</p>
                                        <p className="text-2xl font-orbitron font-bold text-white">{activeMission ? 1 : 0}</p>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <p className="text-xs text-gray-500 font-rajdhani uppercase">Success Rate</p>
                                        <p className="text-2xl font-orbitron font-bold text-accent">{completionRate}%</p>
                                    </div>
                                </div>
                            </div>

                            {/* Achievements */}
                            <div className="glass-card p-6 border border-accent/30">
                                <h3 className="text-sm font-orbitron font-bold text-accent mb-4 uppercase">Achievements</h3>
                                <div className="space-y-2">
                                    {achievements.slice(0, 3).map((achievement) => (
                                        <motion.div
                                            key={achievement.id}
                                            whileHover={{ x: 4, boxShadow: '0 0 15px rgba(57, 255, 20, 0.3)' }}
                                            className="flex items-center gap-3 p-3 bg-black/50 border border-accent/20 rounded-lg cursor-pointer"
                                        >
                                            <span className="text-2xl">{achievement.icon || '🏆'}</span>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm text-white font-rajdhani font-bold truncate">{achievement.name}</p>
                                                <p className="text-xs text-gray-500 font-rajdhani">+{achievement.xpReward} XP</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                    {achievements.length === 0 && (
                                        <div className="text-center py-4">
                                            <p className="text-gray-600 text-xs font-rajdhani">No achievements unlocked</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Join Date */}
                            <div className="glass-card p-6 border border-accent/30">
                                <h3 className="text-sm font-orbitron font-bold text-accent mb-4 uppercase">Service Record</h3>
                                <div>
                                    <p className="text-xs text-gray-500 font-rajdhani uppercase mb-2">Enlisted</p>
                                    <p className="text-lg text-white font-rajdhani">
                                        {user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        }) : 'Unknown'}
                                    </p>
                                </div>
                            </div>

                            {/* Logout Button */}
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleLogout}
                                className="w-full px-6 py-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-500 font-rajdhani font-bold hover:bg-red-500/30 transition-colors"
                            >
                                LOGOUT
                            </motion.button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Profile
