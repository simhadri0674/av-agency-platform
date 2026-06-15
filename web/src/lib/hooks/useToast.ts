import { useState, useCallback } from "react";
interface Toast { id: string; title?: string; description?: string; variant?: "default" | "destructive"; }
let listeners: ((t: Toast[]) => void)[] = [];
let toasts: Toast[] = [];
function dispatch(toast: Toast) {
  toasts = [...toasts, toast];
  listeners.forEach(l => l(toasts));
  setTimeout(() => { toasts = toasts.filter(t => t.id !== toast.id); listeners.forEach(l => l(toasts)); }, 5000);
}
export function toast(t: Omit<Toast, "id">) { dispatch({ id: Math.random().toString(36).slice(2), ...t }); }
export function useToast() {
  const [state, setState] = useState<Toast[]>([]);
  useState(() => { listeners.push(setState); return () => { listeners = listeners.filter(l => l !== setState); }; });
  return { toasts: state, toast };
}
