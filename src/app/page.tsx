'use client';

import dynamic from 'next/dynamic';

// Dynamically import HierarchyFlow to avoid SSR issues with React Flow
const HierarchyFlow = dynamic(() => import('@/components/HierarchyFlow'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center w-full h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-violet-500/30 border-t-violet-500 rounded-full animate-spin" />
        <span className="text-slate-400 text-sm">Loading Hierarchy Editor...</span>
      </div>
    </div>
  ),
});

export default function Home() {
  return <HierarchyFlow />;
}
