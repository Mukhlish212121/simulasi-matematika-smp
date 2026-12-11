"use client";

import React, { useMemo } from "react";
import { Text, RoundedBox } from "@react-three/drei";

export type Mode8 = "exp-mul" | "exp-div" | "exp-pow" | "rad-simplify";

interface Scene8Props {
  mode: Mode8;
  base: number;
  m: number;
  n: number;
  merged: boolean;
  radicalCase: "8_18" | "50_18" | "12_27";
}

export default function ExponentRadicalScene3D({
  mode,
  base,
  m,
  n,
  merged,
  radicalCase,
}: Scene8Props) {
  // Build 3D factor blocks for Exponent modes
  const expBlocks = useMemo(() => {
    const items: {
      pos: [number, number, number];
      label: string;
      color: string;
      textColor: string;
      faded?: boolean;
    }[] = [];

    if (mode === "exp-mul") {
      const total = m + n;
      if (!merged) {
        // Left group: m blocks (Green)
        const leftStart = -((m + n + 1.2) * 0.55);
        for (let i = 0; i < m; i++) {
          items.push({
            pos: [leftStart + i * 1.1, 0, 0],
            label: `${base}`,
            color: "#15803d",
            textColor: "#ffffff",
          });
        }
        // Right group: n blocks (Yellow)
        const rightStart = leftStart + m * 1.1 + 0.9;
        for (let j = 0; j < n; j++) {
          items.push({
            pos: [rightStart + j * 1.1, 0, 0],
            label: `${base}`,
            color: "#eab308",
            textColor: "#14261c",
          });
        }
      } else {
        // Merged into single unified row of m + n blocks
        const startX = -((total - 1) * 1.05) / 2;
        for (let k = 0; k < total; k++) {
          items.push({
            pos: [startX + k * 1.05, 0, 0],
            label: `${base}`,
            color: k < m ? "#15803d" : "#16a34a",
            textColor: "#ffffff",
          });
        }
      }
    } else if (mode === "exp-div") {
      const effM = Math.max(m, n);
      const startX = -((effM - 1) * 1.05) / 2;
      for (let i = 0; i < effM; i++) {
        const isCanceled = merged && i < n;
        items.push({
          pos: [startX + i * 1.05, 0.55, 0],
          label: `${base}`,
          color: isCanceled ? "#cbd5e1" : "#15803d",
          textColor: isCanceled ? "#64748b" : "#ffffff",
          faded: isCanceled,
        });
      }
      // Denominator row below
      const denStart = -((n - 1) * 1.05) / 2;
      for (let j = 0; j < n; j++) {
        items.push({
          pos: [denStart + j * 1.05, -0.75, 0],
          label: `${base}`,
          color: merged ? "#cbd5e1" : "#eab308",
          textColor: merged ? "#64748b" : "#14261c",
          faded: merged,
        });
      }
    } else if (mode === "exp-pow") {
      // n rows of m blocks
      if (!merged) {
        const startY = ((n - 1) * 1.15) / 2;
        const startX = -((m - 1) * 1.05) / 2;
        for (let row = 0; row < n; row++) {
          for (let col = 0; col < m; col++) {
            items.push({
              pos: [startX + col * 1.05, startY - row * 1.15, 0],
              label: `${base}`,
              color: row % 2 === 0 ? "#15803d" : "#eab308",
              textColor: row % 2 === 0 ? "#ffffff" : "#14261c",
            });
          }
        }
      } else {
        const prod = m * n;
        const cols = Math.min(prod, 6);
        const rows = Math.ceil(prod / cols);
        const startX = -((cols - 1) * 1.02) / 2;
        const startY = ((rows - 1) * 1.02) / 2;
        for (let idx = 0; idx < prod; idx++) {
          const r = Math.floor(idx / cols);
          const c = idx % cols;
          items.push({
            pos: [startX + c * 1.02, startY - r * 1.02, 0],
            label: `${base}`,
            color: "#15803d",
            textColor: "#ffffff",
          });
        }
      }
    }
    return items;
  }, [mode, base, m, n, merged]);

  // Radical decomposition tiles in 3D
  const radData = useMemo(() => {
    if (radicalCase === "8_18") {
      return {
        leftLabel: "√8 = 2√2",
        rightLabel: "√18 = 3√2",
        leftCoef: 2,
        rightCoef: 3,
        unit: "√2",
        result: "5√2",
      };
    }
    if (radicalCase === "50_18") {
      return {
        leftLabel: "√50 = 5√2",
        rightLabel: "√18 = 3√2",
        leftCoef: 5,
        rightCoef: 3,
        unit: "√2",
        result: "8√2 (atau 2√2 jika dikurang)",
      };
    }
    return {
      leftLabel: "√12 = 2√3",
      rightLabel: "√27 = 3√3",
      leftCoef: 2,
      rightCoef: 3,
      unit: "√3",
      result: "5√3",
    };
  }, [radicalCase]);

  if (mode !== "rad-simplify") {
    return (
      <group position={[0, 0.2, 0]}>
        {expBlocks.map((b, idx) => (
          <group key={idx} position={b.pos}>
            <RoundedBox args={[0.88, 0.88, 0.88]} radius={0.12} smoothness={4} castShadow>
              <meshStandardMaterial
                color={b.color}
                transparent={Boolean(b.faded)}
                opacity={b.faded ? 0.35 : 1}
              />
            </RoundedBox>
            <Text
              position={[0, 0, 0.46]}
              fontSize={0.38}
              color={b.textColor}
              anchorX="center"
              anchorY="middle"
              fontWeight="bold"
            >
              {b.label}
            </Text>
          </group>
        ))}

        <Text
          position={[0, -1.75, 0]}
          fontSize={0.32}
          color="#14532d"
          anchorX="center"
          anchorY="middle"
          fontWeight="bold"
        >
          {merged
            ? "Blok Faktor Sudah Digabungkan — Basis Tetap!"
            : "Klik 'Gabungkan / Proses Blok' untuk Melihat Perubahan Eksponen"}
        </Text>
      </group>
    );
  }

  // Radical 3D unit tiles view
  const totalTiles = radData.leftCoef + radData.rightCoef;
  const startTileX = -((totalTiles - 1) * 1.05) / 2;

  return (
    <group position={[0, 0.2, 0]}>
      <Text
        position={[0, 1.45, 0]}
        fontSize={0.34}
        color="#14532d"
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
      >
        {`${radData.leftLabel}   +   ${radData.rightLabel}   =   ${radData.result}`}
      </Text>

      {Array.from({ length: totalTiles }).map((_, i) => {
        const isLeft = i < radData.leftCoef;
        const offsetX = merged
          ? startTileX + i * 1.05
          : startTileX + i * 1.05 + (isLeft ? -0.35 : 0.35);

        return (
          <group key={i} position={[offsetX, 0, 0]}>
            <RoundedBox args={[0.92, 1.15, 0.45]} radius={0.1} smoothness={4} castShadow>
              <meshStandardMaterial color={isLeft ? "#15803d" : "#eab308"} />
            </RoundedBox>
            <Text
              position={[0, 0, 0.25]}
              fontSize={0.32}
              color={isLeft ? "#ffffff" : "#14261c"}
              anchorX="center"
              anchorY="middle"
              fontWeight="bold"
            >
              {radData.unit}
            </Text>
          </group>
        );
      })}

      <Text
        position={[0, -1.45, 0]}
        fontSize={0.28}
        color="#166534"
        anchorX="center"
        anchorY="middle"
      >
        {`Ubin satuan sama (${radData.unit}) dapat dijumlahkan koefisiennya!`}
      </Text>
    </group>
  );
}
