import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

const ToastNotification = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      className="fixed top-24 right-4 sm:right-6 z-[350] max-w-[calc(100vw-2rem)] sm:max-w-md animate-fadeIn"
    >
      <div
        className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl border shadow-2xl ${
          type === 'error'
            ? 'border-red-700/70 text-red-50 bg-red-950'
            : 'border-[#b08d4f]/40 text-[#f4efe6] bg-[#15130f]/90 backdrop-blur-xl'
        }`}
      >
        {type === 'error' ? (
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
        ) : (
          <CheckCircle className="w-5 h-5 text-[#e3cf9f] shrink-0" />
        )}
        <span className="text-xs sm:text-sm font-medium">{message}</span>
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-full text-[#a9a49a] hover:text-white transition-colors cursor-pointer shrink-0"
          aria-label="Dismiss notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ToastNotification;
