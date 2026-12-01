import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

// Plain CSS animation (no motion library) so this always-loaded component
// keeps the animation library out of the main bundle -> faster first load.
export function ShareToast({ message }: ToastProps) {
  if (!message) return null;
  return (
    <div
      role="status"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white px-4 py-2.5 rounded-full shadow-lg border border-gray-800 flex items-center gap-2 text-xs font-semibold backdrop-blur-md"
      style={{ animation: 'share-toast-in 0.2s ease-out' }}
    >
      <style>{'@keyframes share-toast-in{from{opacity:0;transform:translate(-50%,20px)}to{opacity:1;transform:translate(-50%,0)}}'}</style>
      <CheckCircle2 className="w-4 h-4 text-blue-400" />
      <span>{message}</span>
    </div>
  );
}
