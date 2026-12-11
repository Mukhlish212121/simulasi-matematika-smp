"use client";

import Link from "next/link";
import { useInFocus } from "@/context/InFocusContext";

export default function HomePage() {
  const { inFocus, toggleInFocus } = useInFocus();

  return (
    <div className={`flex flex-col justify-center ${inFocus ? "h-full gap-3" : "gap-6 py-2"}`}>
      {/* Hero Banner */}
      <section className="rounded-2xl border border-green-200 bg-white p-5 shadow-xs sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-yellow-800">
              Kapita Selekta Matematika SMP &bull; Visualisasi 3D Interaktif
            </span>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-green-950 sm:text-3xl">
              Eksplorasi Konsep Matematika SMP dengan Simulasi 3D
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-green-900/80 sm:text-base">
              Media pembelajaran interaktif untuk mengatasi miskonsepsi siswa pada materi{" "}
              <strong className="text-green-900">Bilangan Berpangkat &amp; Bentuk Akar (Kelas 8)</strong>{" "}
              serta <strong className="text-green-900">Jaring-Jaring &amp; Luas Permukaan Bangun Ruang (Kelas 9)</strong>.
            </p>
          </div>

          <div className="flex flex-col gap-2 rounded-xl border border-yellow-300 bg-yellow-50 p-4 text-xs sm:max-w-xs">
            <p className="font-bold text-yellow-900">Siap Proyeksi Layar Kelas (Laptop 14&quot;)</p>
            <p className="text-yellow-800">
              Aktifkan <strong>Mode InFocus</strong> agar tampilan simulasi terkunci 1 layar penuh tanpa perlu scroll.
            </p>
            <button
              type="button"
              onClick={toggleInFocus}
              className="mt-1 rounded-lg bg-green-800 px-3 py-2 font-bold text-white transition hover:bg-green-700"
            >
              {inFocus ? "Nonaktifkan Mode InFocus" : "Aktifkan Mode InFocus Sekarang"}
            </button>
          </div>
        </div>
      </section>

      {/* Route Cards: Kelas 8 & Kelas 9 */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Card Kelas 8 */}
        <div className="flex flex-col justify-between rounded-2xl border-2 border-green-200 bg-white p-5 shadow-xs transition hover:border-green-600 sm:p-6">
          <div>
            <div className="flex items-center justify-between">
              <span className="rounded-lg bg-green-100 px-3 py-1 text-xs font-extrabold text-green-900">
                KELAS 8 SMP
              </span>
              <span className="text-xs font-semibold text-yellow-700">Aljabar &amp; Bilangan</span>
            </div>
            <h2 className="mt-3 text-xl font-bold text-green-950">
              Bilangan Berpangkat &amp; Bentuk Akar
            </h2>
            <ul className="mt-3 space-y-1.5 text-sm text-green-900/85">
              <li>&bull; Visualisasi blok faktor 3D untuk sifat perkalian, pembagian, &amp; pemangkatan eksponen.</li>
              <li>&bull; Dekomposisi ubin satuan 3D untuk penyederhanaan penjumlahan &amp; pengurangan bentuk akar.</li>
              <li>&bull; Pembongkar langkah bertahap &amp; perbandingan jalur benar vs. jebakan miskonsepsi.</li>
            </ul>
          </div>

          <Link
            href="/kelas-8"
            className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-green-800 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-green-700"
          >
            Buka Simulasi Kelas 8 &rarr;
          </Link>
        </div>

        {/* Card Kelas 9 */}
        <div className="flex flex-col justify-between rounded-2xl border-2 border-green-200 bg-white p-5 shadow-xs transition hover:border-yellow-500 sm:p-6">
          <div>
            <div className="flex items-center justify-between">
              <span className="rounded-lg bg-yellow-100 px-3 py-1 text-xs font-extrabold text-yellow-900">
                KELAS 9 SMP
              </span>
              <span className="text-xs font-semibold text-green-700">Geometri Ruang 3D</span>
            </div>
            <h2 className="mt-3 text-xl font-bold text-green-950">
              Bangun Ruang: Jaring-Jaring &amp; Luas Permukaan
            </h2>
            <ul className="mt-3 space-y-1.5 text-sm text-green-900/85">
              <li>&bull; Model 3D Kubus, Balok, Prisma, Limas, Tabung, Kerucut, &amp; Bangun Gabungan.</li>
              <li>&bull; Slider pembedahan jaring-jaring (3D ke 2D) serta garis bantu tinggi (t) vs. garis pelukis (s).</li>
              <li>&bull; Toggle transparansi bidang tutup &amp; bidang berimpit pada bangun tanpa tutup/gabungan.</li>
            </ul>
          </div>

          <Link
            href="/kelas-9"
            className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-yellow-400 px-4 py-2.5 text-sm font-extrabold text-green-950 transition hover:bg-yellow-300"
          >
            Buka Simulasi Kelas 9 &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
