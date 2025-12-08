'use client';

import { useState } from 'react';
import DropZone from '@/components/DropZone';
import LoadingState from '@/components/LoadingState';
import ResumeCanvas from '@/components/ResumeCanvas';
import ActionBar from '@/components/ActionBar';
import ErrorToast from '@/components/ErrorToast';
import { ResumeData } from '@/types/resume';
import { transformResume } from '@/lib/ai-service';

type AppState = 'empty' | 'loading' | 'populated' | 'error';

export default function Page() {
  const [state, setState] = useState<AppState>('empty');
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (base64: string) => {
    try {
      setState('loading');
      setError(null);

      const data = await transformResume(base64);
      if (data) {
        setResumeData(data);
        setState('populated');
      } else {
        throw new Error('Failed to parse resume data');
      }
    } catch (err: any) {
      console.error('Error processing resume:', err);
      let errorMessage = err?.message || 'Failed to process your resume. Please try again with a valid PDF file.';

      if (errorMessage.includes('429')) {
        errorMessage = 'High traffic volume. Please wait a moment and try again.';
      }

      setError(errorMessage);
      setState('error');

      // Reset to empty state after showing error
      setTimeout(() => {
        setState('empty');
      }, 6000);
    }
  }; const handleResumeUpdate = (data: ResumeData) => {
    setResumeData(data);
  };

  const handleCloseError = () => {
    setError(null);
    setState('empty');
  };

  return (
    <>
      {state === 'empty' && <DropZone onFileSelect={handleFileSelect} />}

      {state === 'loading' && <LoadingState />}

      {state === 'populated' && resumeData && (
        <>
          <ResumeCanvas data={resumeData} onUpdate={handleResumeUpdate} />
          <ActionBar />
        </>
      )}

      {error && <ErrorToast message={error} onClose={handleCloseError} />}

      <style jsx global>{`
        @media print {
          body {
            background: white !important;
          }
          
          .noise-texture::before {
            display: none;
          }
          
          @page {
            margin: 0;
            size: A4;
          }
        }
      `}</style>
    </>
  );
}
