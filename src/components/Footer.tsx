"use client";

import Link from "next/link";
import { useInFocus } from "@/context/InFocusContext";

export default function Footer() {
  const { inFocus } = useInFocus();

  // Hide footer in InFocus mode so laptop 14-inch screen fits 100vh without vertical scroll
  if (inFocus) return null;

  return (
    <footer className="mt-8 border-t border-green-200 bg-white text-green-950">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 text-xs sm:flex-row sm:text-sm">
        <div>
          <p className="font-bold text-green-900">
            Media Pembelajaran Interaktif Matematika SMP (Kelas 8 &amp; Kelas 9)
          </p>
          <p className="text-green-800/80">
            Disusun oleh <span className="font-semibold">Mukhlish</span> — Program Studi S1 Pendidikan Matematika, IKIP Siliwangi (2026)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-semibold text-green-800">
          <Link href="/" className="hover:text-yellow-600">
            Beranda
          </Link>
          <Link href="/kelas-8" className="hover:text-yellow-600">
            Kelas 8
          </Link>
          <Link href="/kelas-9" className="hover:text-yellow-600">
            Kelas 9
          </Link>
        </div>
      </div>
    </footer>
  );
}
