"use client";

import React from "react";
import { InFocusProvider, useInFocus } from "@/context/InFocusContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

function ShellContent({ children }: { children: React.ReactNode }) {
  const { inFocus } = useInFocus();

  return (
    <div
      className={`flex flex-col bg-[#f8faf9] text-green-950 ${
        inFocus ? "h-screen overflow-hidden" : "min-h-screen"
      }`}
    >
      <Navbar />
      <main
        className={`mx-auto w-full max-w-7xl flex-1 px-3 sm:px-4 ${
          inFocus ? "overflow-hidden py-2" : "py-5"
        }`}
      >
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <InFocusProvider>
      <ShellContent>{children}</ShellContent>
    </InFocusProvider>
  );
}
