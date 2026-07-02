"use client";

import {
  createContext,
  useContext,
  useRef,
  type ReactNode,
} from "react";
import { useStore } from "zustand";
import { createUiStore, type UiStore } from "./uiStore";

type StoreApi = ReturnType<typeof createUiStore>;

const StoreContext = createContext<StoreApi | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
  const storeRef = useRef<StoreApi | undefined>(undefined);
  if (storeRef.current === undefined) {
    storeRef.current = createUiStore();
  }
  return (
    <StoreContext.Provider value={storeRef.current}>
      {children}
    </StoreContext.Provider>
  );
}

export function useUiStore<T>(selector: (store: UiStore) => T): T {
  const storeApi = useContext(StoreContext);
  if (!storeApi) {
    throw new Error("useUiStore must be used within StoreProvider");
  }
  return useStore(storeApi, selector);
}
