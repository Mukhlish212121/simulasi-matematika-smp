"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { useInFocus } from "@/context/InFocusContext";
import type { Shape9 } from "@/components/kelas9/SolidGeometryScene3D";

const CanvasWrapper = dynamic(() => import("@/components/CanvasWrapper"), {
  ssr: false,
});
const SolidGeometryScene3D = dynamic(
  () => import("@/components/kelas9/SolidGeometryScene3D"),
  { ssr: false }
);

interface ShapeInfo9 {
  id: Shape9;
  name: string;
  formulaFull: string;
  formulaModified: string;
  exampleCase: string;
  steps: string[];
  misconception: string;
}

const SHAPES_9: ShapeInfo9[] = [
  {
    id: "gabungan",
    name: "Gabungan (Tabung + Kerucut)",
    formulaFull: "L = L_alas_tabung + L_selimut_tabung + L_selimut_kerucut",
    formulaModified: "L = πr² + 2πrt + πrs (Bidang berimpit di tengah DIABAIKAN)",
    exampleCase: "Diameter 12 cm (r = 6 cm), t_tabung = 10 cm, t_kerucut = 8 cm",
    steps: [
      "1. Hitung garis pelukis kerucut: s = √(r² + t²) = √(6² + 8²) = 10 cm.",
      "2. Luas alas tabung: πr² = π(6²) = 36π cm².",
      "3. Luas selimut tabung: 2πrt = 2π(6)(10) = 120π cm².",
      "4. Luas selimut kerucut: πrs = π(6)(10) = 60π cm² → Total = 216π cm².",
    ],
    misconception:
      "Siswa menjumlahkan luas tabung utuh + kerucut utuh sehingga bidang pertemuan di tengah terhitung dua kali, atau memasukkan t = 8 langsung sebagai garis pelukis s.",
  },
  {
    id: "tabung",
    name: "Tabung",
    formulaFull: "L_utuh = 2πr² + 2πrt = 2πr(r + t)",
    formulaModified: "L_tanpa_tutup = πr² + 2πrt",
    exampleCase: "Jari-jari r = 7 cm, tinggi t = 10 cm (π = 22/7)",
    steps: [
      "1. Jaring-jaring selimut tabung berupa persegi panjang (2πr × t).",
      "2. Luas selimut = 2 × (22/7) × 7 × 10 = 440 cm².",
      "3. Jika utuh: 440 + 2(154) = 748 cm². Jika tanpa tutup: 440 + 154 = 594 cm².",
    ],
    misconception:
      "Siswa tetap memakai rumus 2πr(r + t) meskipun soal menyebutkan tabung tanpa tutup.",
  },
  {
    id: "kerucut",
    name: "Kerucut",
    formulaFull: "L_utuh = πr² + πrs = πr(r + s)",
    formulaModified: "L_selimut (topi kerucut) = πrs",
    exampleCase: "Jari-jari r = 6 cm, tinggi kerucut t = 8 cm",
    steps: [
      "1. Cari garis pelukis s dengan Pythagoras: s = √(6² + 8²) = √100 = 10 cm.",
      "2. Luas lingkaran alas = π(6²) = 36π cm².",
      "3. Luas selimut juring = πrs = π(6)(10) = 60π cm² → Total = 96π cm².",
    ],
    misconception:
      "Siswa sering tertukar antara tinggi tegak lurus (t) dengan garis pelukis miring (s).",
  },
  {
    id: "limas",
    name: "Limas Segiempat",
    formulaFull: "L = L_alas + Jumlah Luas 4 Segitiga Sisi Tegak",
    formulaModified: "L_atap_limas (tanpa alas) = 4 × (1/2 × alas × t_sisi_tegak)",
    exampleCase: "Alas persegi s = 10 cm, tinggi limas t = 12 cm",
    steps: [
      "1. Setengah panjang rusuk alas = 10 / 2 = 5 cm.",
      "2. Tinggi segitiga sisi tegak = √(5² + 12²) = 13 cm.",
      "3. Luas = (10 × 10) + 4 × (1/2 × 10 × 13) = 100 + 260 = 360 cm².",
    ],
    misconception:
      "Siswa memakai tinggi limas (12 cm) sebagai tinggi segitiga sisi tegak, bukan 13 cm.",
  },
  {
    id: "kubus",
    name: "Kubus",
    formulaFull: "L_utuh = 6 × s²",
    formulaModified: "L_tanpa_tutup = 5 × s²",
    exampleCase: "Panjang rusuk s = 8 cm",
    steps: [
      "1. Jaring-jaring kubus utuh terdiri dari 6 persegi kongruen.",
      "2. Luas 1 sisi persegi = 8 × 8 = 64 cm².",
      "3. Luas permukaan utuh = 6 × 64 = 384 cm² (tanpa tutup = 5 × 64 = 320 cm²).",
    ],
    misconception:
      "Siswa tertukar antara rumus luas permukaan (6s²) dengan volume kubus (s³).",
  },
  {
    id: "balok",
    name: "Balok",
    formulaFull: "L_utuh = 2(pl + pt + lt)",
    formulaModified: "L_tanpa_tutup = pl + 2pt + 2lt",
    exampleCase: "p = 10 cm, l = 6 cm, t = 5 cm",
    steps: [
      "1. Pasangan alas-tutup: 2 × (10 × 6) = 120 cm².",
      "2. Pasangan depan-belakang: 2 × (10 × 5) = 100 cm².",
      "3. Pasangan kiri-kanan: 2 × (6 × 5) = 60 cm² → Total = 280 cm².",
    ],
    misconception:
      "Siswa hanya mengalikan p × l × t (menghitung volume) saat diminta luas permukaan.",
  },
  {
    id: "prisma",
    name: "Prisma Segitiga",
    formulaFull: "L = (2 × L_alas) + (K_alas × t_prisma)",
    formulaModified: "L_selimut_prisma = K_alas × t_prisma",
    exampleCase: "Alas segitiga siku-siku (3, 4, 5) cm, tinggi prisma 10 cm",
    steps: [
      "1. Luas alas segitiga = 1/2 × 3 × 4 = 6 cm² (dua bidang = 12 cm²).",
      "2. Keliling alas = 3 + 4 + 5 = 12 cm.",
      "3. Luas selimut = 12 × 10 = 120 cm² → Total = 132 cm².",
    ],
    misconception:
      "Siswa lupa mengalikan luas alas dengan 2 atau keliru menghitung keliling segitiga alas.",
  },
];

export default function Kelas9Page() {
  const { inFocus } = useInFocus();

  const [selectedShape, setSelectedShape] = useState<Shape9>("gabungan");
  const [unfold, setUnfold] = useState<number>(0);
  const [showHelperLines, setShowHelperLines] = useState<boolean>(true);
  const [hideCapOrInner, setHideCapOrInner] = useState<boolean>(true);

  const info = SHAPES_9.find((s) => s.id === selectedShape) || SHAPES_9[0];

  return (
    <div
      className={`grid grid-cols-1 gap-3 lg:grid-cols-12 ${
        inFocus ? "h-full" : "min-h-[78vh]"
      }`}
    >
      {/* LEFT COLUMN: 3D GEOMETRY & NET UNFOLDER */}
      <div className="flex flex-col gap-2 lg:col-span-7">
        {/* Shape Selector Bar */}
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-green-200 bg-white p-2.5 shadow-2xs">
          {SHAPES_9.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelectedShape(item.id);
                setUnfold(0);
              }}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                selectedShape === item.id
                  ? "bg-green-800 text-white"
                  : "bg-green-50 text-green-900 hover:bg-green-100"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* Specific 3D Controls (Net Unfolder Slider, t vs s Lines, Cap/Inner Toggle) */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-green-200 bg-white px-3.5 py-2 text-xs shadow-2xs">
          {/* 1. Net Unfolder Slider */}
          <label className="flex items-center gap-2 font-bold text-green-950">
            <span>Buka Jaring-Jaring:</span>
            <input
              type="range"
              min={0}
              max={100}
              value={unfold}
              onChange={(e) => setUnfold(Number(e.target.value))}
              className="w-28 accent-green-700"
            />
            <span className="w-9 rounded bg-green-100 px-1.5 py-0.5 text-center font-extrabold text-green-900">
              {unfold}%
            </span>
          </label>

          {/* 2. Toggle Helper Lines t vs s */}
          <button
            type="button"
            onClick={() => setShowHelperLines((prev) => !prev)}
            className={`rounded-lg border px-2.5 py-1.5 font-bold transition ${
              showHelperLines
                ? "border-yellow-500 bg-yellow-400 text-green-950"
                : "border-green-300 bg-white text-green-900"
            }`}
          >
            {showHelperLines ? "Garis t & s: TAMPIL" : "Garis t & s: SEMBUNYI"}
          </button>

          {/* 3. Toggle Cap / Inner Overlap */}
          <button
            type="button"
            onClick={() => setHideCapOrInner((prev) => !prev)}
            className={`rounded-lg border px-2.5 py-1.5 font-bold transition ${
              hideCapOrInner
                ? "border-green-800 bg-green-800 text-white"
                : "border-green-300 bg-green-50 text-green-900"
            }`}
          >
            {hideCapOrInner
              ? "Tutup / Bidang Dalam: TRANSPARAN"
              : "Tutup / Bidang Dalam: UTUH"}
          </button>
        </div>

        {/* 3D Canvas */}
        <div className="min-h-[290px] flex-1">
          <CanvasWrapper cameraPosition={[4.2, 3.2, 5.2]} fov={42}>
            <SolidGeometryScene3D
              shape={selectedShape}
              unfold={unfold}
              showHelperLines={showHelperLines}
              hideCapOrInner={hideCapOrInner}
            />
          </CanvasWrapper>
        </div>
      </div>

      {/* RIGHT COLUMN: SURFACE AREA BREAKDOWN & MISCONCEPTION */}
      <div className="flex flex-col justify-between gap-2.5 overflow-y-auto rounded-xl border border-green-200 bg-white p-3.5 shadow-2xs lg:col-span-5">
        <div>
          <div className="flex items-center justify-between border-b border-green-100 pb-2">
            <h2 className="text-sm font-extrabold text-green-950 sm:text-base">
              Analisis Luas Permukaan: {info.name}
            </h2>
            <span className="rounded-md bg-yellow-100 px-2 py-0.5 text-[11px] font-bold text-yellow-900">
              Kelas 9
            </span>
          </div>

          {/* Formula Cards */}
          <div className="mt-2.5 space-y-1.5 text-xs">
            <div className="rounded-lg border border-green-200 bg-green-50 px-3 py-2">
              <span className="block text-[10px] font-bold uppercase text-green-700">
                Rumus Bangun Utuh
              </span>
              <span className="font-extrabold text-green-950">{info.formulaFull}</span>
            </div>

            <div className="rounded-lg border border-yellow-300 bg-yellow-50 px-3 py-2">
              <span className="block text-[10px] font-bold uppercase text-yellow-800">
                Modifikasi Tanpa Tutup / Gabungan
              </span>
              <span className="font-extrabold text-green-950">{info.formulaModified}</span>
            </div>
          </div>

          {/* Worked Steps */}
          <div className="mt-2.5 rounded-lg border border-green-200 bg-white p-2.5">
            <p className="text-[11px] font-bold text-green-800">
              Contoh Kasus: {info.exampleCase}
            </p>
            <ul className="mt-1.5 space-y-1 text-xs text-green-950">
              {info.steps.map((st, idx) => (
                <li key={idx} className="rounded bg-green-50/70 px-2 py-1 font-medium">
                  {st}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Misconception Warning */}
        <div className="mt-2 rounded-lg border border-yellow-400 bg-yellow-50 px-3 py-2 text-xs text-yellow-950">
          <span className="font-extrabold text-red-700">&#9888; Titik Rawan Miskonsepsi: </span>
          {info.misconception}
        </div>
      </div>
    </div>
  );
}
