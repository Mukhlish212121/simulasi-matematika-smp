"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { useInFocus } from "@/context/InFocusContext";
import type { Mode8 } from "@/components/kelas8/ExponentRadicalScene3D";

const CanvasWrapper = dynamic(() => import("@/components/CanvasWrapper"), {
  ssr: false,
});
const ExponentRadicalScene3D = dynamic(
  () => import("@/components/kelas8/ExponentRadicalScene3D"),
  { ssr: false }
);

interface PresetProblem8 {
  title: string;
  expr: string;
  steps: { label: string; math: string; note: string }[];
  correctPath: string;
  wrongTrap: string;
}

const PRESETS_8: PresetProblem8[] = [
  {
    title: "Soal 1 (Gabungan Makalah)",
    expr: "((2³ × 2⁴) / 2⁵) + √50 − √18",
    steps: [
      {
        label: "Langkah 1 — Perkalian Eksponen",
        math: "2³ × 2⁴ = 2³⁺⁴ = 2⁷",
        note: "Basis 2 tetap (jangan dikalikan menjadi 4), pangkatnya dijumlahkan.",
      },
      {
        label: "Langkah 2 — Pembagian Eksponen",
        math: "2⁷ / 2⁵ = 2⁷⁻⁵ = 2² = 4",
        note: "Kurangkan eksponen pembilang dengan penyebut pada basis yang sama.",
      },
      {
        label: "Langkah 3 — Sederhanakan Bentuk Akar",
        math: "√50 = √(25×2) = 5√2  dan  √18 = √(9×2) = 3√2",
        note: "Keluarkan faktor bilangan kuadrat sempurna terbesar (25 dan 9).",
      },
      {
        label: "Langkah 4 — Gabungkan Suku Sejenis",
        math: "4 + 5√2 − 3√2 = 4 + 2√2",
        note: "Bilangan bulat 4 dan bentuk akar 2√2 tidak sejenis sehingga tidak digabung.",
      },
    ],
    correctPath: "Hasil akhir: 4 + 2√2 (Basis 2 dipertahankan & akar disederhanakan dulu)",
    wrongTrap: "Jebakan umum: (4⁷ / 2⁵) + √32 atau menjumlahkan 4 + 2√2 menjadi 6√2",
  },
  {
    title: "Soal 2 (Perkalian Basis Sama)",
    expr: "3² × 3⁴",
    steps: [
      {
        label: "Langkah 1 — Uraikan Faktor",
        math: "(3 × 3) × (3 × 3 × 3 × 3)",
        note: "Terdapat 2 faktor angka 3 dikalikan dengan 4 faktor angka 3.",
      },
      {
        label: "Langkah 2 — Jumlahkan Pangkat",
        math: "3²⁺⁴ = 3⁶ = 729",
        note: "Total ada 6 faktor angka 3 yang dikalikan berulang.",
      },
    ],
    correctPath: "Hasil akhir: 3⁶ = 729 (Menggunakan sifat a^m × a^n = a^(m+n))",
    wrongTrap: "Jebakan umum: 9⁶ (mengalikan basis 3×3) atau 3⁸ (mengalikan pangkat 2×4)",
  },
  {
    title: "Soal 3 (Pemangkatan Pangkat)",
    expr: "(2³)²",
    steps: [
      {
        label: "Langkah 1 — Pengulangan Kelompok",
        math: "2³ × 2³",
        note: "Kelompok (2 × 2 × 2) diulang sebanyak 2 kali.",
      },
      {
        label: "Langkah 2 — Kalikan Eksponen",
        math: "2³ˣ² = 2⁶ = 64",
        note: "Sifat (a^m)^n = a^(m×n) menghasilkan pangkat 6.",
      },
    ],
    correctPath: "Hasil akhir: 2⁶ = 64",
    wrongTrap: "Jebakan umum: 2⁵ = 32 (tertukar dengan aturan penjumlahan pangkat 3 + 2)",
  },
  {
    title: "Soal 4 (Penjumlahan Bentuk Akar)",
    expr: "√8 + √18",
    steps: [
      {
        label: "Langkah 1 — Faktor Kuadrat Sempurna",
        math: "√(4 × 2) + √(9 × 2)",
        note: "Jangan menjumlahkan langsung 8 + 18 di dalam tanda akar.",
      },
      {
        label: "Langkah 2 — Jumlahkan Koefisien Akar Sejenis",
        math: "2√2 + 3√2 = (2 + 3)√2 = 5√2",
        note: "Karena radikan sama-sama √2, koefisiennya dapat dijumlahkan.",
      },
    ],
    correctPath: "Hasil akhir: 5√2",
    wrongTrap: "Jebakan umum: √26 (menjumlahkan langsung radikan 8 + 18 di dalam akar)",
  },
];

export default function Kelas8Page() {
  const { inFocus } = useInFocus();

  const [mode, setMode] = useState<Mode8>("exp-mul");
  const [base, setBase] = useState<number>(2);
  const [m, setM] = useState<number>(3);
  const [n, setN] = useState<number>(4);
  const [merged, setMerged] = useState<boolean>(false);
  const [radicalCase, setRadicalCase] = useState<"8_18" | "50_18" | "12_27">("8_18");

  // Preset Stepper state (No free-form input per user specification)
  const [presetIdx, setPresetIdx] = useState<number>(0);
  const [stepCount, setStepCount] = useState<number>(1);

  const currentPreset = PRESETS_8[presetIdx];

  const handleSelectPreset = (idx: number) => {
    setPresetIdx(idx);
    setStepCount(1);
  };

  return (
    <div
      className={`grid grid-cols-1 gap-3 lg:grid-cols-12 ${
        inFocus ? "h-full" : "min-h-[78vh]"
      }`}
    >
      {/* LEFT COLUMN: 3D VISUALIZATION CANVAS */}
      <div className="flex flex-col gap-2 lg:col-span-7">
        {/* Top Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-green-200 bg-white p-2.5 shadow-2xs">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "exp-mul", label: "Perkalian (a^m × a^n)" },
              { id: "exp-div", label: "Pembagian (a^m : a^n)" },
              { id: "exp-pow", label: "Pemangkatan (a^m)^n" },
              { id: "rad-simplify", label: "Bentuk Akar (√a + √b)" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setMode(tab.id as Mode8);
                  setMerged(false);
                }}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                  mode === tab.id
                    ? "bg-green-800 text-white"
                    : "bg-green-50 text-green-900 hover:bg-green-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMerged((prev) => !prev)}
            className="rounded-lg bg-yellow-400 px-3 py-1.5 text-xs font-extrabold text-green-950 shadow-2xs transition hover:bg-yellow-300"
          >
            {merged ? "Pisahkan Blok 3D" : "Gabungkan / Proses Blok 3D"}
          </button>
        </div>

        {/* Parameter Sliders */}
        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-green-200 bg-white px-3.5 py-2 text-xs shadow-2xs">
          {mode !== "rad-simplify" ? (
            <>
              <label className="flex items-center gap-1.5 font-bold text-green-950">
                Basis (a):
                <select
                  value={base}
                  onChange={(e) => setBase(Number(e.target.value))}
                  className="rounded border border-green-300 bg-green-50 px-2 py-1 font-bold text-green-900"
                >
                  <option value={2}>2</option>
                  <option value={3}>3</option>
                  <option value={5}>5</option>
                </select>
              </label>

              <label className="flex items-center gap-2 font-bold text-green-950">
                Pangkat m = <span className="text-green-700">{m}</span>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={m}
                  onChange={(e) => {
                    setM(Number(e.target.value));
                    setMerged(false);
                  }}
                  className="w-24 accent-green-700"
                />
              </label>

              <label className="flex items-center gap-2 font-bold text-green-950">
                Pangkat n = <span className="text-yellow-700">{n}</span>
                <input
                  type="range"
                  min={1}
                  max={4}
                  value={n}
                  onChange={(e) => {
                    setN(Number(e.target.value));
                    setMerged(false);
                  }}
                  className="w-24 accent-yellow-500"
                />
              </label>
            </>
          ) : (
            <label className="flex items-center gap-2 font-bold text-green-950">
              Pilih Bentuk Akar:
              <select
                value={radicalCase}
                onChange={(e) => {
                  setRadicalCase(e.target.value as "8_18" | "50_18" | "12_27");
                  setMerged(false);
                }}
                className="rounded border border-green-300 bg-green-50 px-2.5 py-1 font-bold text-green-900"
              >
                <option value="8_18">√8 + √18 (Miskonsepsi √26)</option>
                <option value="50_18">√50 &amp; √18 (Contoh Soal Makalah)</option>
                <option value="12_27">√12 + √27</option>
              </select>
            </label>
          )}
        </div>

        {/* 3D Canvas Container */}
        <div className="min-h-[290px] flex-1">
          <CanvasWrapper cameraPosition={[0, 1.8, 7.2]} fov={42}>
            <ExponentRadicalScene3D
              mode={mode}
              base={base}
              m={m}
              n={n}
              merged={merged}
              radicalCase={radicalCase}
            />
          </CanvasWrapper>
        </div>
      </div>

      {/* RIGHT COLUMN: STEP-BY-STEP STEPPER & MISCONCEPTION COMPARISON */}
      <div className="flex flex-col justify-between gap-2.5 overflow-y-auto rounded-xl border border-green-200 bg-white p-3.5 shadow-2xs lg:col-span-5">
        <div>
          <div className="flex items-center justify-between border-b border-green-100 pb-2">
            <h2 className="text-sm font-extrabold text-green-950 sm:text-base">
              Pembongkar Langkah &amp; Miskonsepsi
            </h2>
            <span className="rounded-md bg-yellow-100 px-2 py-0.5 text-[11px] font-bold text-yellow-900">
              Kelas 8
            </span>
          </div>

          {/* Preset Buttons */}
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {PRESETS_8.map((item, i) => (
              <button
                key={item.title}
                type="button"
                onClick={() => handleSelectPreset(i)}
                className={`rounded-md border px-2 py-1 text-[11px] font-bold transition ${
                  presetIdx === i
                    ? "border-green-800 bg-green-800 text-white"
                    : "border-green-200 bg-green-50/70 text-green-900 hover:bg-green-100"
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>

          {/* Problem Expression Box */}
          <div className="mt-2.5 flex items-center justify-between rounded-lg border border-yellow-300 bg-yellow-50 px-3 py-2">
            <div>
              <span className="block text-[10px] font-bold uppercase text-yellow-800">
                Bentuk Soal
              </span>
              <span className="text-base font-extrabold text-green-950 sm:text-lg">
                {currentPreset.expr}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setStepCount(1)}
                className="rounded-md border border-green-300 bg-white px-2 py-1 text-xs font-bold text-green-900 hover:bg-green-50"
              >
                Reset
              </button>
              <button
                type="button"
                disabled={stepCount >= currentPreset.steps.length}
                onClick={() =>
                  setStepCount((s) => Math.min(currentPreset.steps.length, s + 1))
                }
                className="rounded-md bg-green-800 px-2.5 py-1 text-xs font-bold text-white hover:bg-green-700 disabled:opacity-40"
              >
                Langkah +1 ({stepCount}/{currentPreset.steps.length})
              </button>
            </div>
          </div>

          {/* Step Cards */}
          <div className="mt-2.5 space-y-2">
            {currentPreset.steps.slice(0, stepCount).map((st, idx) => (
              <div
                key={idx}
                className="rounded-lg border-l-4 border-green-700 bg-green-50/80 px-3 py-2"
              >
                <p className="text-xs font-bold text-green-900">{st.label}</p>
                <p className="text-sm font-extrabold text-green-950">{st.math}</p>
                <p className="text-xs text-green-800">{st.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison: Correct vs Misconception */}
        <div className="mt-2 space-y-1.5 border-t border-green-100 pt-2 text-xs">
          <div className="rounded-lg border border-green-300 bg-green-50 px-2.5 py-1.5 font-semibold text-green-950">
            <span className="font-extrabold text-green-800">&#10003; Jalur Benar: </span>
            {currentPreset.correctPath}
          </div>
          <div className="rounded-lg border border-yellow-400 bg-yellow-50 px-2.5 py-1.5 font-semibold text-yellow-950">
            <span className="font-extrabold text-red-700">&#9888; Jebakan Siswa: </span>
            {currentPreset.wrongTrap}
          </div>
        </div>
      </div>
    </div>
  );
}
