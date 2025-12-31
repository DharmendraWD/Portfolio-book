"use client"; // Required for animation libraries

import dynamic from 'next/dynamic';

// We dynamically import the Book component to avoid "window is not defined" errors during build
const PortfolioBook = dynamic(() => import('./components/PortfolioBook'), { 
  ssr: false,
  loading: () => <div className="h-screen bg-slate-900 flex items-center justify-center text-white ">Loading Book...</div>
});

export default function page() {
  return (
    // h-screen here prevents the page from being taller than the window
    <main className="bg-[#0f172a] h-screen w-screen overflow-hidden">
      <PortfolioBook />
    </main>
  );
}