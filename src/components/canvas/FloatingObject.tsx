"use client";

import { MeshDistortMaterial, Float, Stars } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

export function FloatingObject() {
    const meshRef = useRef<THREE.Mesh>(null);

    // Create slow rotating background particles
    const particles = useMemo(() => {
        const temp = [];
        for (let i = 0; i < 100; i++) {
            const t = Math.random() * 100;
            const factor = 20 + Math.random() * 100;
            const speed = 0.01 + Math.random() / 200;
            const xFactor = -50 + Math.random() * 100;
            const yFactor = -50 + Math.random() * 100;
            const zFactor = -50 + Math.random() * 100;
            temp.push({ t, factor, speed, xFactor, yFactor, zFactor });
        }
        return temp;
    }, []);

    const dummy = useMemo(() => new THREE.Object3D(), []);
    const particlesRef = useRef<THREE.InstancedMesh>(null);

    useFrame((state) => {
        // Subtle mesh animation
        if (meshRef.current) {
            meshRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.2;
            meshRef.current.rotation.y = Math.cos(state.clock.getElapsedTime() * 0.2) * 0.2;
        }

        // Particles animation
        particles.forEach((particle, i) => {
            let { t, factor, speed, xFactor, yFactor, zFactor } = particle;
            t = particle.t += speed / 2;
            const a = Math.cos(t) + Math.sin(t * 1) / 10;
            const b = Math.sin(t) + Math.cos(t * 2) / 10;
            const s = Math.cos(t);
            dummy.position.set(
                (xFactor + Math.cos(t / 10) * factor + (Math.sin(t * 1) * factor) / 10),
                (yFactor + Math.sin(t / 10) * factor + (Math.cos(t * 2) * factor) / 10),
                (zFactor + Math.cos(t / 10) * factor + (Math.sin(t * 3) * factor) / 10)
            );
            dummy.scale.set(s, s, s);
            dummy.updateMatrix();
            particlesRef.current?.setMatrixAt(i, dummy.matrix);
        });
        if (particlesRef.current) particlesRef.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <>
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

            <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
                <mesh ref={meshRef} castShadow receiveShadow>
                    <torusKnotGeometry args={[1, 0.3, 256, 32]} />
                    <MeshDistortMaterial
                        color="#0ea5e9"
                        speed={3}
                        distort={0.4}
                        radius={1}
                        emissive="#020617"
                        metalness={0.8}
                        roughness={0.2}
                    />
                </mesh>
            </Float>

            <instancedMesh ref={particlesRef} args={[undefined, undefined, 100]}>
                <sphereGeometry args={[0.1, 16, 16]} />
                <meshStandardMaterial color="#60a5fa" emissive="#60a5fa" emissiveIntensity={2} transparent opacity={0.3} />
            </instancedMesh>
        </>
    );
}
