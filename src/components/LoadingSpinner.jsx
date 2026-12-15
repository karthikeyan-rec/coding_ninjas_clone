import React from 'react';
import { Loader2 } from 'lucide-react';

export function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 text-[#667085]">
      <Loader2 className="h-8 w-8 animate-spin text-[#F36A21]" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}
