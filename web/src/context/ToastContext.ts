import { createContext } from 'react';
import type { ToastItem } from '@/components/ui/ToastViewport';

export type ToastOptions = Omit<ToastItem, 'id'>;

export const ToastContext = createContext<((toast: ToastOptions) => void) | null>(null);
