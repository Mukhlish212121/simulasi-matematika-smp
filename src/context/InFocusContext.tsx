"use client";

import React, { createContext, useContext, useState } from "react";

interface InFocusContextType {
  inFocus: boolean;
  toggleInFocus: () => void;
  setInFocus: (value: boolean) => void;
}

const InFocusContext = createContext<InFocusContextType>({
  inFocus: false,
  toggleInFocus: () => {},
  setInFocus: () => {},
});

export function InFocusProvider({ children }: { children: React.ReactNode }) {
  const [inFocus, setInFocus] = useState(false);

  const toggleInFocus = () => setInFocus((prev) => !prev);

  return (
    <InFocusContext.Provider value={{ inFocus, toggleInFocus, setInFocus }}>
      {children}
    </InFocusContext.Provider>
  );
}

export function useInFocus() {
  return useContext(InFocusContext);
}
