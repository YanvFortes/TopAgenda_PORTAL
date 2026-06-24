import { create } from "zustand";

interface UIState {
  sidebarOpen: boolean;
  collapsed: boolean;
  toggleSidebar: () => void;
  toggleCollapsed: () => void;
  closeSidebar: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: false,
  collapsed: false,

  toggleSidebar: () =>
    set((state) => ({ sidebarOpen: !state.sidebarOpen })),

  closeSidebar: () => set({ sidebarOpen: false }),

  toggleCollapsed: () =>
    set((state) => ({ collapsed: !state.collapsed })),
}));