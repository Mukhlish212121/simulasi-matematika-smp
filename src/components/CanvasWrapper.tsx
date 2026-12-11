"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

interface CanvasWrapperProps {
  children: React.ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
}

export default function CanvasWrapper({
  children,
  cameraPosition = [5, 4, 6],
  fov = 45,
}: CanvasWrapperProps) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-green-200 bg-gradient-to-b from-white via-green-50/40 to-yellow-50/40">
      <Suspense
        fallback={
          <div className="flex h-full w-full items-center justify-center text-sm font-semibold text-green-800">
            Memuat Ruang Visual 3D...
          </div>
        }
      >
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: cameraPosition, fov }}
        >
          <color attach="background" args={["#f9fbf9"]} />
          <ambientLight intensity={0.75} />
          <directionalLight position={[8, 12, 8]} intensity={1.1} castShadow />
          <directionalLight position={[-6, -4, -6]} intensity={0.35} color="#fef08a" />
          <gridHelper args={[16, 16, "#86efac", "#e2e8f0"]} position={[0, -2.2, 0]} />
          {children}
          <OrbitControls
            enableDamping
            dampingFactor={0.08}
            minDistance={3}
            maxDistance={18}
          />
        </Canvas>
      </Suspense>

      <div className="pointer-events-none absolute bottom-2 left-2 rounded-md border border-green-200 bg-white/90 px-2.5 py-1 text-[11px] font-medium text-green-900 shadow-2xs">
        Seret: Putar 3D &bull; Scroll: Perbesar/Perkecil &bull; Klik Kanan: Geser
      </div>
    </div>
  );
}
