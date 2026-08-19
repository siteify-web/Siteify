"use client";

import { createContext, useContext } from "react";

export type WipeFn = (label: string, swap: () => void) => void;

export const WipeContext = createContext<WipeFn | null>(null);

export function useWipe(): WipeFn | null {
  return useContext(WipeContext);
}