import { create } from 'zustand';

export const useUIStore = create((set) => ({
  sidebarCollapsed: false,
  sidebarOpen: true,
  
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  
  closeSidebar: () => set({ sidebarOpen: false }),
  
  openSidebar: () => set({ sidebarOpen: true }),
}));
