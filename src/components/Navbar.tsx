"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useInFocus } from "@/context/InFocusContext";

export default function Navbar() {
  const pathname = usePathname();
  const { inFocus, toggleInFocus } = useInFocus();

  const navItems = [
    { href: "/", label: "Beranda" },
    { href: "/kelas-8", label: "Kelas 8: Eksponen & Akar" },
    { href: "/kelas-9", label: "Kelas 9: Bangun Ruang 3D" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 border-b border-green-800 bg-green-800 text-white shadow-sm ${
        inFocus ? "py-1.5" : "py-2.5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-yellow-400 font-extrabold text-green-950 shadow-xs">
            3D
          </div>
          <div>
            <span className="block text-sm font-bold tracking-tight sm:text-base">
              Simulasi Matematika SMP
            </span>
            {!inFocus && (
              <span className="block text-[11px] text-green-100">
                Visualisasi 3D &amp; Pembongkar Miskonsepsi
              </span>
            )}
          </div>
        </Link>

        {/* Multi-Route Navigation */}
        <nav className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? "bg-yellow-400 text-green-950 shadow-xs"
                    : "bg-green-900/60 text-white hover:bg-green-700"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Mode InFocus Toggle */}
          <button
            type="button"
            onClick={toggleInFocus}
            title="Optimalkan tampilan satu layar penuh tanpa scroll untuk proyektor InFocus di laptop 14 inci"
            className={`ml-1 flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
              inFocus
                ? "border-yellow-300 bg-yellow-400 text-green-950 ring-2 ring-yellow-200"
                : "border-yellow-400/70 bg-green-950/60 text-yellow-300 hover:bg-yellow-400 hover:text-green-950"
            }`}
          >
            <span className="inline-block h-2 w-2 rounded-full bg-current" />
            {inFocus ? "Mode InFocus: AKTIF" : "Mode InFocus"}
          </button>
        </nav>
      </div>
    </header>
  );
}
