import type { Metadata } from "next";
import "./globals.css";
import AppShell from "@/components/AppShell";

export const metadata: Metadata = {
  title: "Simulasi Matematika SMP 3D — Kelas 8 & Kelas 9",
  description:
    "Media pembelajaran interaktif 3D berbasis Next.js dan Tailwind CSS untuk materi Bilangan Berpangkat & Bentuk Akar (Kelas 8) serta Bangun Ruang (Kelas 9).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
