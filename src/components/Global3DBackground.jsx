import React, { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import {
    HologramGlobe,
    HexGridChamber,
    TacticalWarMap,
    DataCommandCore,
    SatelliteNetwork
} from './3DScenes'

const Global3DBackground = ({ scene = 'home' }) => {
    const [isVisible, setIsVisible] = useState(true)


    useEffect(() => {
        const handleVisibilityChange = () => {
            setIsVisible(!document.hidden)
        }

        document.addEventListener('visibilitychange', handleVisibilityChange)
        return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
    }, [])



    const renderScene = () => {
        switch (scene) {
            case 'home':
                return <HologramGlobe />
            case 'profile':
                return <HexGridChamber />
            case 'missions':
                return <TacticalWarMap />
            case 'dashboard':
                return <DataCommandCore />
            case 'about':
                return <SatelliteNetwork />
            default:
                return <HologramGlobe />
        }
    }

    return (
        <div className="fixed inset-0 -z-10 pointer-events-none opacity-80">
            <Canvas
                camera={{ position: [0, 0, 8], fov: 50 }}
                gl={{
                    antialias: true,
                    alpha: true,
                    powerPreference: 'high-performance'
                }}
                dpr={[1, 1.5]} // Limit pixel ratio for performance
                frameloop={isVisible ? 'always' : 'never'} // Pause when tab inactive
            >
                <Suspense fallback={null}>
                    <ambientLight intensity={0.3} />
                    <pointLight position={[10, 10, 10]} intensity={0.5} color="#22c55e" />
                    <pointLight position={[-10, -10, -10]} intensity={0.3} color="#22d3ee" />

                    {renderScene()}
                </Suspense>
            </Canvas>
        </div>
    )
}

export default Global3DBackground
