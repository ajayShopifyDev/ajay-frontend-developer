'use client';

import dynamic from 'next/dynamic';

const HierarchyFlow = dynamic(
  () => import('@/components/HierarchyFlow'),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center w-full h-screen bg-slate-50">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-[#1e3a5f] border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-slate-600 font-medium tracking-wide">Initializing Application...</p>
        </div>
      </div>
    )
  }
);

export default function Home() {
  return (
    <main className="min-h-screen bg-blue-400">
      <HierarchyFlow />
    </main>
  );
}
