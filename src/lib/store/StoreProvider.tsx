"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { useStore } from "zustand";
import { createUiStore, type UiStore } from "./uiStore";

type StoreApi = ReturnType<typeof createUiStore>;

const StoreContext = createContext<StoreApi | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
    const [store] = useState<StoreApi>(createUiStore);
    return (
        <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
    );
}

export function useUiStore<T>(selector: (store: UiStore) => T): T {
    const storeApi = useContext(StoreContext);
    if (!storeApi) {
        throw new Error("useUiStore must be used within StoreProvider");
    }
    return useStore(storeApi, selector);
}
