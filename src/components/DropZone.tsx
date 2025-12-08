'use client';

import { Upload } from 'lucide-react';
import { useState, useCallback } from 'react';
import { fileToBase64 } from '@/lib/utils';

interface DropZoneProps {
  onFileSelect: (base64: string) => void;
}

export default function DropZone({ onFileSelect }: DropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const processFile = async (file: File) => {
    if (file && file.type === 'application/pdf') {
      setIsProcessing(true);
      try {
        const base64 = await fileToBase64(file);
        onFileSelect(base64);
      } catch (error) {
        console.error('Error converting file:', error);
      } finally {
        setIsProcessing(false);
      }
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    processFile(file);
  }, [onFileSelect]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  }, [onFileSelect]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative w-full max-w-2xl p-16 
          border-2 border-dashed rounded-lg
          transition-all duration-200 ease-out
          cursor-pointer
          ${isDragging
            ? 'border-[#2C5F4F] border-solid bg-[#E8F2EF]'
            : 'border-gray-300 hover:border-[#2C5F4F] hover:bg-[#E8F2EF]/30'
          }
        `}
      >
        <input
          type="file"
          accept="application/pdf"
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />

        <div className="flex flex-col items-center text-center">
          <div className={`
            mb-6 p-6 rounded-full 
            transition-colors duration-200
            ${isDragging ? 'bg-[#2C5F4F]' : 'bg-gray-100'}
          `}>
            <Upload
              className={`w-12 h-12 transition-colors duration-200 ${isDragging ? 'text-white' : 'text-[#2C5F4F]'
                }`}
            />
          </div>

          <h2 className="font-playfair text-3xl font-semibold text-[#1A1A1A] mb-3">
            Upload Your Resume
          </h2>

          <p className="text-[#6B6B6B] text-base font-inter leading-relaxed max-w-md">
            Drag and drop your PDF resume here, or click to browse.
            Our AI will transform it into an editable, high-impact document.
          </p>

          <div className="mt-6 px-6 py-2 bg-[#2C5F4F] text-white rounded-md font-inter text-sm font-medium">
            Choose File
          </div>
        </div>
      </div>
    </div>
  );
}
