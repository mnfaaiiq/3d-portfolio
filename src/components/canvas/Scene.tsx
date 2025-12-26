"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { FloatingObject } from "./FloatingObject";
import { CameraRig } from "./CameraRig";
import { EffectComposer, Bloom, Noise } from "@react-three/postprocessing";

interface SceneProps {
    scrollProgress: number;
}

export default function Scene({ scrollProgress }: SceneProps) {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none">
            <Canvas
                shadows
                camera={{ position: [0, 0, 5], fov: 75 }}
                dpr={[1, 2]}
            >
                <color attach="background" args={["#030303"]} />
                <fog attach="fog" args={["#030303", 5, 20]} />

                <ambientLight intensity={0.5} />
                <spotLight
                    position={[10, 10, 10]}
                    angle={0.15}
                    penumbra={1}
                    intensity={1.5}
                    castShadow
                />
                <pointLight position={[-10, -10, -10]} intensity={1} color="#3b82f6" />

                <Suspense fallback={null}>
                    <CameraRig scrollProgress={scrollProgress}>
                        <FloatingObject />
                    </CameraRig>
                </Suspense>

                <EffectComposer>
                    <Bloom luminanceThreshold={1} mipmapBlur intensity={1.5} radius={0.4} />
                    <Noise opacity={0.05} />
                </EffectComposer>

                <Environment preset="night" />
            </Canvas>
        </div>
    );
}
