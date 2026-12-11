"use client";

import React, { useMemo } from "react";
import { Line, Text } from "@react-three/drei";
import * as THREE from "three";

export type Shape9 =
  | "kubus"
  | "balok"
  | "prisma"
  | "limas"
  | "tabung"
  | "kerucut"
  | "gabungan";

interface Scene9Props {
  shape: Shape9;
  unfold: number; // 0 to 100
  showHelperLines: boolean; // Toggle t (yellow) vs s (green)
  hideCapOrInner: boolean; // Toggle lid/inner overlap transparency
}

export default function SolidGeometryScene3D({
  shape,
  unfold,
  showHelperLines,
  hideCapOrInner,
}: Scene9Props) {
  const u = unfold / 100; // normalized 0..1
  const halfPi = Math.PI / 2;

  // Cone / Cylinder / Composite helper geometry
  const coneSlant = useMemo(() => Math.sqrt(1.2 * 1.2 + 1.6 * 1.6), []); // r=1.2, t=1.6 -> s=2.0

  // 1. KUBUS (s = 2) with 6 animated folding faces
  if (shape === "kubus") {
    const s = 2;
    const h = s / 2;
    const angle = u * halfPi;

    return (
      <group position={[0, -0.6, 0]}>
        {/* Alas (Bottom) */}
        <mesh rotation={[-halfPi, 0, 0]} position={[0, 0, 0]}>
          <planeGeometry args={[s, s]} />
          <meshStandardMaterial color="#15803d" side={THREE.DoubleSide} />
        </mesh>

        {/* Depan (Front) */}
        <group position={[0, 0, h]} rotation={[angle, 0, 0]}>
          <mesh position={[0, h, 0]}>
            <planeGeometry args={[s, s]} />
            <meshStandardMaterial color="#16a34a" side={THREE.DoubleSide} />
          </mesh>
        </group>

        {/* Belakang (Back) */}
        <group position={[0, 0, -h]} rotation={[-angle, 0, 0]}>
          <mesh position={[0, h, 0]}>
            <planeGeometry args={[s, s]} />
            <meshStandardMaterial color="#16a34a" side={THREE.DoubleSide} />
          </mesh>
          {/* Tutup (Top attached to Back face) */}
          <group position={[0, s, 0]} rotation={[-angle, 0, 0]}>
            <mesh position={[0, h, 0]}>
              <planeGeometry args={[s, s]} />
              <meshStandardMaterial
                color="#eab308"
                side={THREE.DoubleSide}
                transparent={hideCapOrInner}
                opacity={hideCapOrInner ? 0.12 : 0.95}
              />
            </mesh>
          </group>
        </group>

        {/* Kiri (Left) */}
        <group position={[-h, 0, 0]} rotation={[0, 0, angle]}>
          <mesh position={[0, h, 0]} rotation={[0, halfPi, 0]}>
            <planeGeometry args={[s, s]} />
            <meshStandardMaterial color="#22c55e" side={THREE.DoubleSide} />
          </mesh>
        </group>

        {/* Kanan (Right) */}
        <group position={[h, 0, 0]} rotation={[0, 0, -angle]}>
          <mesh position={[0, h, 0]} rotation={[0, -halfPi, 0]}>
            <planeGeometry args={[s, s]} />
            <meshStandardMaterial color="#22c55e" side={THREE.DoubleSide} />
          </mesh>
        </group>

        {showHelperLines && (
          <group>
            <Line
              points={[
                [0, 0, 0],
                [0, s, 0],
              ]}
              color="#eab308"
              lineWidth={3}
            />
            <Text position={[0.35, 1, 0]} fontSize={0.26} color="#a16207" fontWeight="bold">
              t = s
            </Text>
          </group>
        )}
      </group>
    );
  }

  // 2. BALOK (p=2.6, l=1.6, t=1.4)
  if (shape === "balok") {
    const p = 2.6;
    const l = 1.6;
    const t = 1.4;
    const angle = u * halfPi;

    return (
      <group position={[0, -0.6, 0]}>
        {/* Alas */}
        <mesh rotation={[-halfPi, 0, 0]}>
          <planeGeometry args={[p, l]} />
          <meshStandardMaterial color="#15803d" side={THREE.DoubleSide} />
        </mesh>

        {/* Depan */}
        <group position={[0, 0, l / 2]} rotation={[angle, 0, 0]}>
          <mesh position={[0, t / 2, 0]}>
            <planeGeometry args={[p, t]} />
            <meshStandardMaterial color="#16a34a" side={THREE.DoubleSide} />
          </mesh>
        </group>

        {/* Belakang + Tutup */}
        <group position={[0, 0, -l / 2]} rotation={[-angle, 0, 0]}>
          <mesh position={[0, t / 2, 0]}>
            <planeGeometry args={[p, t]} />
            <meshStandardMaterial color="#16a34a" side={THREE.DoubleSide} />
          </mesh>
          <group position={[0, t, 0]} rotation={[-angle, 0, 0]}>
            <mesh position={[0, l / 2, 0]}>
              <planeGeometry args={[p, l]} />
              <meshStandardMaterial
                color="#eab308"
                side={THREE.DoubleSide}
                transparent={hideCapOrInner}
                opacity={hideCapOrInner ? 0.12 : 0.95}
              />
            </mesh>
          </group>
        </group>

        {/* Kiri */}
        <group position={[-p / 2, 0, 0]} rotation={[0, 0, angle]}>
          <mesh position={[0, t / 2, 0]} rotation={[0, halfPi, 0]}>
            <planeGeometry args={[l, t]} />
            <meshStandardMaterial color="#22c55e" side={THREE.DoubleSide} />
          </mesh>
        </group>

        {/* Kanan */}
        <group position={[p / 2, 0, 0]} rotation={[0, 0, -angle]}>
          <mesh position={[0, t / 2, 0]} rotation={[0, -halfPi, 0]}>
            <planeGeometry args={[l, t]} />
            <meshStandardMaterial color="#22c55e" side={THREE.DoubleSide} />
          </mesh>
        </group>

        {showHelperLines && (
          <group>
            <Line
              points={[
                [0, 0, 0],
                [0, t, 0],
              ]}
              color="#eab308"
              lineWidth={3}
            />
            <Text position={[0.45, t / 2, 0]} fontSize={0.26} color="#a16207" fontWeight="bold">
              t = 1,4
            </Text>
          </group>
        )}
      </group>
    );
  }

  // 3. PRISMA SEGITIGA
  if (shape === "prisma") {
    const spread = u * 1.4;
    return (
      <group position={[0, 0, 0]}>
        {/* Badan Prisma */}
        <mesh position={[0, 0, 0]} scale={[1 + u * 0.2, 1, 1]}>
          <cylinderGeometry args={[1.3, 1.3, 2.2, 3]} />
          <meshStandardMaterial
            color="#16a34a"
            wireframe={u > 0.45}
            transparent
            opacity={0.88}
          />
        </mesh>

        {/* Alas Bawah */}
        <mesh position={[0, -1.1 - spread * 0.4, 0]} rotation={[u * 0.6, 0, 0]}>
          <cylinderGeometry args={[1.3, 1.3, 0.06, 3]} />
          <meshStandardMaterial color="#15803d" />
        </mesh>

        {/* Tutup Atas */}
        <mesh position={[0, 1.1 + spread * 0.4, 0]} rotation={[-u * 0.6, 0, 0]}>
          <cylinderGeometry args={[1.3, 1.3, 0.06, 3]} />
          <meshStandardMaterial
            color="#eab308"
            transparent={hideCapOrInner}
            opacity={hideCapOrInner ? 0.15 : 0.95}
          />
        </mesh>

        {showHelperLines && (
          <group>
            <Line
              points={[
                [0, -1.1, 0],
                [0, 1.1, 0],
              ]}
              color="#eab308"
              lineWidth={3}
            />
            <Text position={[0.55, 0, 0]} fontSize={0.25} color="#a16207" fontWeight="bold">
              t prisma
            </Text>
          </group>
        )}
      </group>
    );
  }

  // 4. LIMAS SEGIEMPAT (Alas s = 2.2, tinggi limas t = 1.8)
  if (shape === "limas") {
    const baseS = 2.2;
    const hBase = baseS / 2;
    const tLimas = 1.8;
    const slantH = Math.sqrt(hBase * hBase + tLimas * tLimas);
    const closedTilt = Math.atan2(hBase, tLimas);
    const openAngle = closedTilt + u * (halfPi - closedTilt);

    return (
      <group position={[0, -0.7, 0]}>
        {/* Alas Persegi */}
        <mesh rotation={[-halfPi, 0, 0]}>
          <planeGeometry args={[baseS, baseS]} />
          <meshStandardMaterial color="#15803d" side={THREE.DoubleSide} />
        </mesh>

        {/* 4 Sisi Tegak Segitiga */}
        {[0, 1, 2, 3].map((idx) => {
          const rotY = idx * halfPi;
          return (
            <group key={idx} rotation={[0, rotY, 0]}>
              <group position={[0, 0, hBase]} rotation={[openAngle, 0, 0]}>
                <mesh position={[0, slantH / 2, 0]}>
                  <coneGeometry args={[hBase * 1.414, slantH, 4]} />
                  <meshStandardMaterial
                    color={idx % 2 === 0 ? "#16a34a" : "#22c55e"}
                    transparent
                    opacity={0.85}
                  />
                </mesh>
              </group>
            </group>
          );
        })}

        {showHelperLines && (
          <group>
            {/* Tinggi limas t (kuning) */}
            <Line
              points={[
                [0, 0, 0],
                [0, tLimas, 0],
              ]}
              color="#eab308"
              lineWidth={3}
            />
            <Text position={[-0.45, tLimas / 2, 0]} fontSize={0.24} color="#a16207" fontWeight="bold">
              t limas
            </Text>
            {/* Tinggi sisi tegak s (hijau) */}
            <Line
              points={[
                [0, tLimas, 0],
                [0, 0, hBase],
              ]}
              color="#15803d"
              lineWidth={3}
            />
            <Text position={[0.65, tLimas / 2, hBase / 2]} fontSize={0.24} color="#14532d" fontWeight="bold">
              t sisi tegak
            </Text>
          </group>
        )}
      </group>
    );
  }

  // 5. TABUNG (r = 1.2, t = 2.2) with unrolling lateral rectangle
  if (shape === "tabung") {
    const r = 1.2;
    const t = 2.2;
    const thetaLength = Math.PI * 2 * (1 - u * 0.85);
    const flatWidth = 2 * Math.PI * r * u;

    return (
      <group position={[0, 0, 0]}>
        {/* Selimut Tabung (melengkung ke persegi panjang) */}
        {u < 0.95 ? (
          <mesh>
            <cylinderGeometry args={[r, r, t, 40, 1, true, 0, thetaLength]} />
            <meshStandardMaterial color="#16a34a" side={THREE.DoubleSide} />
          </mesh>
        ) : (
          <mesh position={[0, 0, 0]}>
            <planeGeometry args={[2 * Math.PI * r * 0.65, t]} />
            <meshStandardMaterial color="#16a34a" side={THREE.DoubleSide} />
          </mesh>
        )}

        {/* Lingkaran Alas */}
        <mesh
          position={[0, -t / 2 - u * 0.85, u * 0.6]}
          rotation={[-halfPi + u * halfPi, 0, 0]}
        >
          <circleGeometry args={[r, 36]} />
          <meshStandardMaterial color="#15803d" side={THREE.DoubleSide} />
        </mesh>

        {/* Lingkaran Tutup (bisa disembunyikan pada Tabung Tanpa Tutup) */}
        <mesh
          position={[0, t / 2 + u * 0.85, u * 0.6]}
          rotation={[halfPi - u * halfPi, 0, 0]}
        >
          <circleGeometry args={[r, 36]} />
          <meshStandardMaterial
            color="#eab308"
            side={THREE.DoubleSide}
            transparent={hideCapOrInner}
            opacity={hideCapOrInner ? 0.1 : 0.95}
          />
        </mesh>

        {u > 0.7 && (
          <Text position={[0, -t / 2 - 1.55, 0]} fontSize={0.25} color="#14532d" fontWeight="bold">
            {`Selimut Tabung = Persegi Panjang (2πr × t) | lebar bukaan: ${flatWidth.toFixed(1)}`}
          </Text>
        )}

        {showHelperLines && (
          <group>
            <Line
              points={[
                [0, -t / 2, 0],
                [0, t / 2, 0],
              ]}
              color="#eab308"
              lineWidth={3}
            />
            <Text position={[0.35, 0, 0]} fontSize={0.26} color="#a16207" fontWeight="bold">
              t
            </Text>
            <Line
              points={[
                [0, -t / 2, 0],
                [r, -t / 2, 0],
              ]}
              color="#15803d"
              lineWidth={3}
            />
            <Text position={[r / 2, -t / 2 + 0.25, 0]} fontSize={0.25} color="#14532d" fontWeight="bold">
              r
            </Text>
          </group>
        )}
      </group>
    );
  }

  // 6. KERUCUT (r = 1.2, t = 1.6, s = 2.0)
  if (shape === "kerucut") {
    const r = 1.2;
    const t = 1.6;
    const thetaLength = Math.PI * 2 * (1 - u * 0.65);

    return (
      <group position={[0, -0.2, 0]}>
        {/* Selimut Kerucut */}
        <mesh position={[0, 0.2, 0]} rotation={[u * 0.55, 0, 0]}>
          <coneGeometry args={[r * (1 + u * 0.35), t * (1 - u * 0.25), 40, 1, true, 0, thetaLength]} />
          <meshStandardMaterial color="#16a34a" side={THREE.DoubleSide} />
        </mesh>

        {/* Lingkaran Alas */}
        <mesh
          position={[0, -t / 2 + 0.2 - u * 0.85, u * 0.5]}
          rotation={[halfPi - u * halfPi, 0, 0]}
        >
          <circleGeometry args={[r, 36]} />
          <meshStandardMaterial
            color="#eab308"
            side={THREE.DoubleSide}
            transparent={hideCapOrInner}
            opacity={hideCapOrInner ? 0.12 : 0.95}
          />
        </mesh>

        {showHelperLines && (
          <group position={[0, 0.2, 0]}>
            {/* Tinggi t (kuning) */}
            <Line
              points={[
                [0, -t / 2, 0],
                [0, t / 2, 0],
              ]}
              color="#eab308"
              lineWidth={3}
            />
            <Text position={[-0.25, 0, 0]} fontSize={0.25} color="#a16207" fontWeight="bold">
              t
            </Text>
            {/* Jari-jari r */}
            <Line
              points={[
                [0, -t / 2, 0],
                [r, -t / 2, 0],
              ]}
              color="#15803d"
              lineWidth={3}
            />
            <Text position={[r / 2, -t / 2 - 0.25, 0]} fontSize={0.24} color="#14532d" fontWeight="bold">
              r
            </Text>
            {/* Garis pelukis s (hijau) */}
            <Line
              points={[
                [0, t / 2, 0],
                [r, -t / 2, 0],
              ]}
              color="#15803d"
              lineWidth={3.5}
            />
            <Text position={[r * 0.68, 0.1, 0]} fontSize={0.26} color="#14532d" fontWeight="bold">
              {`s = ${coneSlant.toFixed(1)}`}
            </Text>
          </group>
        )}
      </group>
    );
  }

  // 7. BANGUN GABUNGAN: Tabung Tanpa Tutup + Kerucut Tanpa Alas (Soal Makalah Kelas 9)
  const r = 1.2;
  const tTab = 1.8;
  const tKer = 1.5;
  const splitY = u * 0.95;

  return (
    <group position={[0, -0.35, 0]}>
      {/* Selimut Kerucut (atas) */}
      <mesh position={[0, tTab / 2 + tKer / 2 + splitY, 0]}>
        <coneGeometry args={[r, tKer, 40, 1, true]} />
        <meshStandardMaterial color="#16a34a" side={THREE.DoubleSide} />
      </mesh>

      {/* Bidang Berimpit di Tengah (Tutup Tabung / Alas Kerucut) */}
      <mesh position={[0, tTab / 2 + splitY * 0.5, 0]} rotation={[-halfPi, 0, 0]}>
        <circleGeometry args={[r, 36]} />
        <meshStandardMaterial
          color="#ef4444"
          side={THREE.DoubleSide}
          transparent
          opacity={hideCapOrInner ? 0.06 : 0.78}
        />
      </mesh>

      {/* Selimut Tabung (bawah) */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[r, r, tTab, 40, 1, true]} />
        <meshStandardMaterial color="#22c55e" side={THREE.DoubleSide} />
      </mesh>

      {/* Lingkaran Alas Tabung */}
      <mesh position={[0, -tTab / 2 - splitY * 0.65, 0]} rotation={[halfPi, 0, 0]}>
        <circleGeometry args={[r, 36]} />
        <meshStandardMaterial color="#15803d" side={THREE.DoubleSide} />
      </mesh>

      {showHelperLines && (
        <group>
          {/* Tinggi kerucut t (kuning) */}
          <Line
            points={[
              [0, tTab / 2 + splitY, 0],
              [0, tTab / 2 + tKer + splitY, 0],
            ]}
            color="#eab308"
            lineWidth={3}
          />
          <Text
            position={[-0.35, tTab / 2 + tKer / 2 + splitY, 0]}
            fontSize={0.23}
            color="#a16207"
            fontWeight="bold"
          >
            t kerucut
          </Text>
          {/* Garis pelukis s (hijau) */}
          <Line
            points={[
              [0, tTab / 2 + tKer + splitY, 0],
              [r, tTab / 2 + splitY, 0],
            ]}
            color="#14532d"
            lineWidth={3.5}
          />
          <Text
            position={[r * 0.72, tTab / 2 + tKer / 2 + splitY, 0]}
            fontSize={0.24}
            color="#14532d"
            fontWeight="bold"
          >
            s
          </Text>
        </group>
      )}
    </group>
  );
}
