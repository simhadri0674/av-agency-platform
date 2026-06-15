import { create } from "zustand";
interface UIStore { chatOpen: boolean; setChatOpen: (v: boolean) => void; }
export const useUIStore = create<UIStore>(set => ({ chatOpen: false, setChatOpen: v => set({ chatOpen: v }) }));
