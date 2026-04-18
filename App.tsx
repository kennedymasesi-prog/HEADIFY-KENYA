import React, { Component, ReactNode, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { WhyHeadify } from './components/WhyHeadify';
import { ProductGrid } from './components/ProductGrid';
import { Socials } from './components/Socials';
import { FinalCTA } from './components/FinalCTA';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { ContactMenu } from './components/ContactMenu';
import { startFormTimer } from './lib/security';

// ✅ FIX: Self-healing error boundary — catches crashes and recovers gracefully
interface BoundaryProps { children: ReactNode; fallback?: ReactNode }
interface BoundaryState { hasError: boolean }

class ErrorBoundary extends React.Component<BoundaryProps, BoundaryState> {
  constructor(props: BoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(err: Error) { console.warn('[Headify] Component recovered from:', err.message); }
  render() {
    if (this.state.hasError) return this.props.fallback ?? null;
    return this.props.children;
  }
}

export default function App() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // 🛡️ SECURITY CORE — Load protection suite
    startFormTimer();

    const handleLoad = () => {
      // Small delay for smooth transition and logo float animation start
      setTimeout(() => setIsReady(true), 800);
    };

    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
      return () => window.removeEventListener('load', handleLoad);
    }
  }, []);

  return (
    <>
      <AnimatePresence>
        {!isReady && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[1000000] bg-bg flex flex-col items-center justify-center pointer-events-none"
          >
            <div className="w-16 h-1 skeleton-pulse bg-accent mb-4" />
            <span className="text-[10px] uppercase tracking-[4px] font-bold text-ink opacity-40 skeleton-pulse">
              Loading Headify Experience
            </span>
          </motion.div>
        )}
      </AnimatePresence>
      <Navbar />
      <ContactMenu />
      <div className="min-h-[100dvh] flex flex-col bg-bg overflow-x-hidden max-w-full transform-gpu pt-16 md:pt-20 selection:bg-accent selection:text-bg">
        <div className="flex flex-grow max-w-full relative">

          {/* Rail — desktop only */}
          <aside className="w-20 border-r border-ink/10 flex-col justify-between items-center py-10 sticky top-20 h-[calc(100vh-80px)] hidden lg:flex shrink-0">
            <div className="w-10 h-10 bg-accent flex items-center justify-center text-bg font-black text-xl rounded-sm">H</div>
            <div className="rail-text text-[10px] uppercase tracking-[4px] font-bold text-muted opacity-60 whitespace-nowrap">
              Est. 2020 • Nairobi
            </div>
            <div className="flex flex-col gap-3 text-[8px] text-accent opacity-40">
              <span>●</span><span>●</span><span>●</span>
            </div>
          </aside>

          <main className="flex-grow w-full min-w-0">
            {/* ✅ Each section wrapped in its own error boundary — one crash can't kill the page */}
            <ErrorBoundary><Hero /></ErrorBoundary>
            <ErrorBoundary><About /></ErrorBoundary>
            <ErrorBoundary><ProductGrid /></ErrorBoundary>
            <ErrorBoundary><WhyHeadify /></ErrorBoundary>
            <ErrorBoundary><Socials /></ErrorBoundary>
            <ErrorBoundary><FinalCTA /></ErrorBoundary>
            <ErrorBoundary><Newsletter /></ErrorBoundary>
            <ErrorBoundary><Footer /></ErrorBoundary>
          </main>

        </div>
      </div>
    </>
  );
}
