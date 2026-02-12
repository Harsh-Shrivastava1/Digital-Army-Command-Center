import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CommandPanel = ({ isOpen, onClose }) => {
    const [input, setInput] = useState('')
    const [output, setOutput] = useState([
        { type: 'system', text: 'SECURE COMMAND TERMINAL v2.0' },
        { type: 'system', text: 'Type /help for available commands' },
        { type: 'system', text: '---' }
    ])

    const commands = {
        '/help': () => [
            { type: 'info', text: 'Available Commands:' },
            { type: 'command', text: '/status - System status' },
            { type: 'command', text: '/clearance - Access level' },
            { type: 'command', text: '/mission - Random mission brief' },
            { type: 'command', text: '/time - Current time' },
            { type: 'command', text: '/clear - Clear terminal' },
            { type: 'command', text: '/exit - Close terminal' }
        ],
        '/status': () => [
            { type: 'success', text: '✓ All systems operational' },
            { type: 'info', text: 'Defense Network: ONLINE' },
            { type: 'info', text: 'Satellite Grid: CONNECTED' },
            { type: 'info', text: 'Encryption: ACTIVE' }
        ],
        '/clearance': () => [
            { type: 'success', text: 'Access Level: COMMANDER' },
            { type: 'info', text: 'Clearance: TOP SECRET' },
            { type: 'info', text: 'Authorization: GRANTED' }
        ],
        '/mission': () => {
            const missions = [
                'Secure the northern perimeter',
                'Intercept encrypted communications',
                'Deploy tactical reconnaissance',
                'Establish forward operating base',
                'Neutralize hostile cyber threats'
            ]
            const randomMission = missions[Math.floor(Math.random() * missions.length)]
            return [
                { type: 'warning', text: 'CLASSIFIED MISSION BRIEF' },
                { type: 'info', text: `Objective: ${randomMission}` },
                { type: 'info', text: 'Priority: HIGH' }
            ]
        },
        '/time': () => [
            { type: 'info', text: `Current Time: ${new Date().toLocaleTimeString()}` },
            { type: 'info', text: `Date: ${new Date().toLocaleDateString()}` }
        ],
        '/clear': () => 'CLEAR',
        '/exit': () => 'EXIT'
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!input.trim()) return

        // Add user input to output
        const newOutput = [...output, { type: 'user', text: `> ${input}` }]

        // Process command
        const cmd = input.toLowerCase().trim()
        if (commands[cmd]) {
            const result = commands[cmd]()

            if (result === 'CLEAR') {
                setOutput([
                    { type: 'system', text: 'Terminal cleared' },
                    { type: 'system', text: '---' }
                ])
            } else if (result === 'EXIT') {
                onClose()
            } else {
                setOutput([...newOutput, ...result])
            }
        } else {
            setOutput([...newOutput, { type: 'error', text: `Command not found: ${input}` }])
        }

        setInput('')
    }

    if (!isOpen) return null

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 20 }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-3xl max-h-[600px] bg-black border-2 border-neon-green rounded-lg overflow-hidden shadow-2xl"
                >
                    {/* Header */}
                    <div className="bg-neon-green/10 border-b border-neon-green px-4 py-3 flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 rounded-full bg-red-500" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500" />
                            <div className="w-3 h-3 rounded-full bg-green-500" />
                            <span className="ml-4 text-neon-green font-orbitron text-sm">SECURE TERMINAL</span>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-neon-green hover:text-red-500 transition-colors"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Output */}
                    <div className="h-96 overflow-y-auto p-4 font-mono text-sm bg-black/50">
                        {output.map((line, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.02 }}
                                className={`mb-1 ${line.type === 'user' ? 'text-white' :
                                        line.type === 'error' ? 'text-red-400' :
                                            line.type === 'success' ? 'text-green-400' :
                                                line.type === 'warning' ? 'text-yellow-400' :
                                                    line.type === 'command' ? 'text-cyan-400 ml-4' :
                                                        line.type === 'info' ? 'text-gray-300 ml-4' :
                                                            'text-neon-green'
                                    }`}
                            >
                                {line.text}
                            </motion.div>
                        ))}
                    </div>

                    {/* Input */}
                    <form onSubmit={handleSubmit} className="border-t border-neon-green p-4 bg-black/50">
                        <div className="flex items-center space-x-2">
                            <span className="text-neon-green font-mono">&gt;</span>
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                className="flex-1 bg-transparent text-white font-mono outline-none"
                                placeholder="Enter command..."
                                autoFocus
                            />
                        </div>
                    </form>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    )
}

export default CommandPanel
