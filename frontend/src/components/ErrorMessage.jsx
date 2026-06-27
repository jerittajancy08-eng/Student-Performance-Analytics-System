import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="w-16 h-16 rounded-2xl bg-rose-50 flex items-center justify-center">
        <AlertTriangle size={28} className="text-rose-500" />
      </div>
      <div className="text-center">
        <p className="font-semibold text-slate-700">Something went wrong</p>
        <p className="text-sm text-slate-400 mt-1 max-w-sm">{message || 'Could not connect to backend. Make sure Flask is running on port 5000.'}</p>
      </div>
      {onRetry && (
        <button onClick={onRetry} className="btn-secondary flex items-center gap-2 text-sm py-2 px-4">
          <RefreshCw size={14} />
          Try Again
        </button>
      )}
    </div>
  );
}
