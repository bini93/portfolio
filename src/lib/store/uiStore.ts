import { createStore } from "zustand/vanilla";

export interface UiState {
  activeSection: string;
  isMobileMenuOpen: boolean;
}

export interface UiActions {
  setActiveSection: (section: string) => void;
  setMobileMenuOpen: (open: boolean) => void;
}

export type UiStore = UiState & UiActions;

const defaultInitState: UiState = {
  activeSection: "hero",
  isMobileMenuOpen: false,
};

export const createUiStore = (initState: UiState = defaultInitState) =>
  createStore<UiStore>()((set) => ({
    ...initState,
    setActiveSection: (section) => set({ activeSection: section }),
    setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  }));
