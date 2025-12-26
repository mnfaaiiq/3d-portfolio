"use client";

import { useFrame } from "@react-three/fiber";
import { easing } from "maath";
import * as THREE from "three";
import { useRef } from "react";

interface CameraRigProps {
    children: React.ReactNode;
    scrollProgress: number;
}

export function CameraRig({ children, scrollProgress }: CameraRigProps) {
    const group = useRef<THREE.Group>(null);

    useFrame((state, delta) => {
        // Smooth camera position based on scroll
        // Hero: z=5, scroll=0
        // Mid: z=2, scroll=0.5
        // End: z=0, scroll=1
        const targetZ = 5 - scrollProgress * 5;
        const targetY = -scrollProgress * 2;

        easing.damp3(state.camera.position, [0, targetY, targetZ], 0.25, delta);

        // Subtle rotation based on scroll
        if (group.current) {
            easing.dampE(
                group.current.rotation,
                [scrollProgress * Math.PI * 0.2, scrollProgress * Math.PI * 0.5, 0],
                0.5,
                delta
            );
        }
    });

    return <group ref={group}>{children}</group>;
}
