'use client';

import { useEffect } from 'react';
import { X, AlertCircle } from 'lucide-react';

interface ErrorToastProps {
  message: string;
  onClose: () => void;
}

export default function ErrorToast({ message, onClose }: ErrorToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-24 right-6 z-50 animate-in slide-in-from-bottom-5 duration-300">
      <div className="bg-white border-l-4 border-red-500 shadow-lg rounded-lg p-4 flex items-start gap-3 max-w-md">
        <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
        
        <div className="flex-1">
          <h3 className="font-inter font-medium text-sm text-[#1A1A1A] mb-1">
            Error
          </h3>
          <p className="font-inter text-sm text-[#6B6B6B]">
            {message}
          </p>
        </div>
        
        <button
          onClick={onClose}
          className="text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
