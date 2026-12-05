import { useContext } from 'react';
import { ToastContext, type ToastOptions } from '@/context/ToastContext';

/** Returns `toast(options)`, which shows a transient message. */
export function useToast(): (toast: ToastOptions) => void {
  const show = useContext(ToastContext);
  if (!show) throw new Error('useToast must be used inside ToastProvider');
  return show;
}
