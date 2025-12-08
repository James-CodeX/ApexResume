'use client';

import { Download } from 'lucide-react';

export default function ActionBar() {
  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 print:hidden">
      <div 
        className="bg-[#1A1A1A]/90 backdrop-blur-xl border-t border-white/10"
        style={{ backdropFilter: 'blur(12px)' }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-center">
          <button
            onClick={handleDownload}
            className="
              flex items-center gap-3 
              px-8 py-3 
              bg-[#2C5F4F] hover:bg-[#1e4a3d]
              text-white font-inter font-medium text-sm
              rounded-md
              transition-all duration-200
              active:scale-[0.98]
              shadow-lg hover:shadow-xl
            "
          >
            <Download className="w-5 h-5" />
            Download PDF
          </button>
        </div>
      </div>
    </div>
  );
}
