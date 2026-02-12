import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere, Ring, Line } from '@react-three/drei'
import * as THREE from 'three'

// Hologram Globe Scene for Home
export const HologramGlobe = () => {
    const globeRef = useRef()
    const ringsRef = useRef([])
    const nodesRef = useRef([])

    // Slow rotation
    useFrame((state) => {
        if (globeRef.current) {
            globeRef.current.rotation.y += 0.001
        }

        // Radar sweep effect every 6-8 seconds
        const time = state.clock.getElapsedTime()
        const sweepAngle = (time % 8) / 8 * Math.PI * 2

        // Pulse rings
        ringsRef.current.forEach((ring, i) => {
            if (ring) {
                const scale = 1 + Math.sin(time * 0.5 + i) * 0.1
                ring.scale.set(scale, scale, scale)
            }
        })
    })

    // Generate random nodes on globe surface
    const nodes = useMemo(() => {
        const nodePositions = []
        for (let i = 0; i < 50; i++) {
            const theta = Math.random() * Math.PI * 2
            const phi = Math.acos(2 * Math.random() - 1)
            const radius = 2.5

            nodePositions.push({
                x: radius * Math.sin(phi) * Math.cos(theta),
                y: radius * Math.sin(phi) * Math.sin(theta),
                z: radius * Math.cos(phi)
            })
        }
        return nodePositions
    }, [])

    return (
        <group>
            {/* Main Globe */}
            <Sphere ref={globeRef} args={[2, 32, 32]}>
                <meshBasicMaterial
                    color="#22c55e"
                    wireframe
                    transparent
                    opacity={0.15}
                />
            </Sphere>

            {/* Inner glow sphere */}
            <Sphere args={[1.9, 32, 32]}>
                <meshBasicMaterial
                    color="#22c55e"
                    transparent
                    opacity={0.05}
                />
            </Sphere>

            {/* Radar Rings */}
            {[3, 4, 5].map((radius, i) => (
                <Ring
                    key={i}
                    ref={(el) => (ringsRef.current[i] = el)}
                    args={[radius - 0.05, radius + 0.05, 64]}
                    rotation={[Math.PI / 2, 0, 0]}
                >
                    <meshBasicMaterial
                        color="#22c55e"
                        transparent
                        opacity={0.1 - i * 0.02}
                        side={THREE.DoubleSide}
                    />
                </Ring>
            ))}

            {/* Network Nodes */}
            {nodes.map((pos, i) => (
                <mesh key={i} position={[pos.x, pos.y, pos.z]}>
                    <sphereGeometry args={[0.03, 8, 8]} />
                    <meshBasicMaterial
                        color="#22c55e"
                        transparent
                        opacity={0.6}
                    />
                </mesh>
            ))}

            {/* Connection Lines (simplified) */}
            {nodes.slice(0, 20).map((pos, i) => {
                if (i === 0) return null
                const prevPos = nodes[i - 1]
                return (
                    <Line
                        key={`line-${i}`}
                        points={[
                            [pos.x, pos.y, pos.z],
                            [prevPos.x, prevPos.y, prevPos.z]
                        ]}
                        color="#22c55e"
                        transparent
                        opacity={0.1}
                        lineWidth={0.5}
                    />
                )
            })}
        </group>
    )
}

// Hex Grid Scene for Profile
export const HexGridChamber = () => {
    const scanLineRef = useRef()
    const gridRef = useRef()

    useFrame((state) => {
        const time = state.clock.getElapsedTime()

        // Scan line movement (10s loop)
        if (scanLineRef.current) {
            scanLineRef.current.position.y = Math.sin(time * 0.2) * 3
        }

        // Subtle grid pulse
        if (gridRef.current) {
            gridRef.current.material.opacity = 0.1 + Math.sin(time * 0.5) * 0.05
        }
    })

    // Generate hex grid
    const hexGrid = useMemo(() => {
        const hexes = []
        const size = 0.3
        const rows = 20
        const cols = 20

        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                const x = col * size * 1.5 - (cols * size * 1.5) / 2
                const z = row * size * Math.sqrt(3) - (rows * size * Math.sqrt(3)) / 2
                const offset = col % 2 === 0 ? 0 : size * Math.sqrt(3) / 2

                hexes.push({ x, z: z + offset })
            }
        }
        return hexes
    }, [])

    return (
        <group>
            {/* Hex Grid Plane */}
            {hexGrid.map((hex, i) => (
                <mesh key={i} position={[hex.x, -2, hex.z]} rotation={[-Math.PI / 2, 0, 0]}>
                    <ringGeometry args={[0.25, 0.28, 6]} />
                    <meshBasicMaterial
                        color="#22c55e"
                        transparent
                        opacity={0.08}
                        side={THREE.DoubleSide}
                    />
                </mesh>
            ))}

            {/* Scan Line */}
            <mesh ref={scanLineRef} position={[0, 0, 0]}>
                <planeGeometry args={[15, 0.1]} />
                <meshBasicMaterial
                    color="#22d3ee"
                    transparent
                    opacity={0.3}
                    side={THREE.DoubleSide}
                />
            </mesh>

            {/* Light beams from above */}
            {[0, 1, 2].map((i) => (
                <mesh key={i} position={[i * 2 - 2, 4, 0]} rotation={[0, 0, 0]}>
                    <cylinderGeometry args={[0.1, 0.5, 8, 16, 1, true]} />
                    <meshBasicMaterial
                        color="#ffffff"
                        transparent
                        opacity={0.03}
                        side={THREE.DoubleSide}
                    />
                </mesh>
            ))}
        </group>
    )
}

// Tactical Grid Scene for Missions
export const TacticalWarMap = () => {
    const markersRef = useRef([])

    useFrame((state) => {
        const time = state.clock.getElapsedTime()

        // Pulsing markers
        markersRef.current.forEach((marker, i) => {
            if (marker) {
                const pulse = 0.8 + Math.sin(time * 2 + i) * 0.2
                marker.scale.set(pulse, pulse, pulse)
            }
        })
    })

    const markers = useMemo(() => {
        return Array.from({ length: 8 }, () => ({
            x: (Math.random() - 0.5) * 10,
            y: 0.1,
            z: (Math.random() - 0.5) * 10
        }))
    }, [])

    return (
        <group>
            {/* Grid Floor */}
            <gridHelper args={[20, 40, '#22c55e', '#22c55e']} />
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
                <planeGeometry args={[20, 20]} />
                <meshBasicMaterial
                    color="#000000"
                    transparent
                    opacity={0.5}
                />
            </mesh>

            {/* Location Markers */}
            {markers.map((pos, i) => (
                <group key={i} position={[pos.x, pos.y, pos.z]}>
                    <mesh ref={(el) => (markersRef.current[i] = el)}>
                        <cylinderGeometry args={[0.3, 0.3, 0.05, 32]} />
                        <meshBasicMaterial
                            color="#22c55e"
                            transparent
                            opacity={0.4}
                        />
                    </mesh>
                    {/* Vertical beam */}
                    <mesh position={[0, 1, 0]}>
                        <cylinderGeometry args={[0.02, 0.02, 2, 8]} />
                        <meshBasicMaterial
                            color="#22c55e"
                            transparent
                            opacity={0.2}
                        />
                    </mesh>
                </group>
            ))}

            {/* Route lines between markers */}
            {markers.slice(0, -1).map((pos, i) => {
                const nextPos = markers[i + 1]
                return (
                    <Line
                        key={`route-${i}`}
                        points={[
                            [pos.x, 0.1, pos.z],
                            [nextPos.x, 0.1, nextPos.z]
                        ]}
                        color="#22c55e"
                        transparent
                        opacity={0.15}
                        lineWidth={1}
                    />
                )
            })}
        </group>
    )
}

// Data Command Core for Dashboard
export const DataCommandCore = () => {
    const spheresRef = useRef([])
    const ringsRef = useRef([])

    useFrame((state) => {
        const time = state.clock.getElapsedTime()

        // Orbiting rings
        ringsRef.current.forEach((ring, i) => {
            if (ring) {
                ring.rotation.y = time * 0.3 * (i % 2 === 0 ? 1 : -1)
                ring.rotation.x = Math.sin(time * 0.2 + i) * 0.2
            }
        })

        // Gentle sphere rotation
        spheresRef.current.forEach((sphere, i) => {
            if (sphere) {
                sphere.rotation.y = time * 0.1
            }
        })
    })

    const dataSpheres = useMemo(() => {
        return [
            { x: -3, y: 1, z: 0, size: 0.5 },
            { x: 0, y: 0, z: 0, size: 0.8 },
            { x: 3, y: -1, z: 0, size: 0.6 }
        ]
    }, [])

    return (
        <group>
            {/* Data Spheres */}
            {dataSpheres.map((sphere, i) => (
                <group key={i} position={[sphere.x, sphere.y, sphere.z]}>
                    <Sphere ref={(el) => (spheresRef.current[i] = el)} args={[sphere.size, 16, 16]}>
                        <meshBasicMaterial
                            color="#22c55e"
                            wireframe
                            transparent
                            opacity={0.2}
                        />
                    </Sphere>

                    {/* Orbiting rings */}
                    {[1.2, 1.5, 1.8].map((radius, j) => (
                        <Ring
                            key={j}
                            ref={(el) => (ringsRef.current[i * 3 + j] = el)}
                            args={[radius * sphere.size - 0.02, radius * sphere.size + 0.02, 32]}
                        >
                            <meshBasicMaterial
                                color="#22d3ee"
                                transparent
                                opacity={0.15}
                                side={THREE.DoubleSide}
                            />
                        </Ring>
                    ))}
                </group>
            ))}

            {/* Wave grid below */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]}>
                <planeGeometry args={[15, 15, 30, 30]} />
                <meshBasicMaterial
                    color="#22c55e"
                    wireframe
                    transparent
                    opacity={0.08}
                />
            </mesh>
        </group>
    )
}

// Satellite Network for About
export const SatelliteNetwork = () => {
    const satellitesRef = useRef([])
    const orbitsRef = useRef([])

    useFrame((state) => {
        const time = state.clock.getElapsedTime()

        // Orbit satellites
        satellitesRef.current.forEach((satellite, i) => {
            if (satellite) {
                const angle = time * 0.2 + i * (Math.PI * 2 / 5)
                const radius = 3 + i * 0.5
                satellite.position.x = Math.cos(angle) * radius
                satellite.position.z = Math.sin(angle) * radius
            }
        })

        // Rotate orbit lines
        orbitsRef.current.forEach((orbit, i) => {
            if (orbit) {
                orbit.rotation.y = time * 0.1
            }
        })
    })

    return (
        <group>
            {/* Central hub */}
            <Sphere args={[0.3, 16, 16]}>
                <meshBasicMaterial
                    color="#22c55e"
                    transparent
                    opacity={0.3}
                />
            </Sphere>

            {/* Orbit lines */}
            {[3, 3.5, 4, 4.5, 5].map((radius, i) => (
                <Ring
                    key={i}
                    ref={(el) => (orbitsRef.current[i] = el)}
                    args={[radius - 0.01, radius + 0.01, 64]}
                    rotation={[Math.PI / 2 + i * 0.1, 0, 0]}
                >
                    <meshBasicMaterial
                        color="#22c55e"
                        transparent
                        opacity={0.1}
                        side={THREE.DoubleSide}
                    />
                </Ring>
            ))}

            {/* Satellites */}
            {[0, 1, 2, 3, 4].map((i) => (
                <mesh key={i} ref={(el) => (satellitesRef.current[i] = el)}>
                    <boxGeometry args={[0.15, 0.15, 0.15]} />
                    <meshBasicMaterial
                        color="#22d3ee"
                        transparent
                        opacity={0.4}
                    />
                </mesh>
            ))}
        </group>
    )
}
