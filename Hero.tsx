import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="flex flex-col relative w-full">
      {/* Page 1: 3D Logo - Sticky Background with dynamic viewport height */}
      <section className="sticky top-0 w-full h-[55dvh] sm:h-[60dvh] md:h-[calc(100dvh-80px)] bg-bg z-0 overflow-hidden px-3 sm:px-4 md:px-10 lg:px-[4cm] py-3 md:py-12">
        <div className="w-full h-full relative flex items-center justify-center bg-black rounded-[24px] md:rounded-[48px] shadow-2xl border border-ink/5">
          {/* Decorative Circle */}
          <div className="absolute w-[280px] h-[280px] md:w-[650px] md:h-[650px] border border-accent/10 rounded-full animate-pulse" />
          
          {/* Static Logo with 3D aesthetic */}
          <div className="w-full h-full z-10 flex items-center justify-center p-6 md:p-12">
            <h1 className="text-[clamp(60px,18vw,220px)] font-black tracking-tighter text-accent uppercase leading-none text-center animate-float"
                style={{ 
                  textShadow: '0 1px 0 #b3903a, 0 2px 0 #a68434, 0 3px 0 #99792e, 0 4px 0 #8c6d28, 0 5px 0 #806222, 0 6px 1px rgba(0,0,0,.1), 0 0 5px rgba(0,0,0,.1), 0 1px 3px rgba(0,0,0,.3), 0 3px 5px rgba(0,0,0,.2), 0 5px 10px rgba(0,0,0,.25), 0 10px 10px rgba(0,0,0,.2), 0 20px 20px rgba(0,0,0,.15)' 
                }}
            >
              HEADIFY
            </h1>
          </div>
          
          <div className="absolute top-6 right-6 md:top-10 md:right-10 bg-secondary text-white px-4 py-1.5 md:px-6 md:py-2.5 font-bold text-[10px] md:text-xs rotate-[4deg] z-20 shadow-lg">
            NEW ARRIVAL
          </div>

          {/* Mobile Scroll Indicator - Enhanced with motion */}
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ 
              opacity: [0.3, 0.6, 0.3],
              y: [0, 8, 0] 
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{ willChange: 'transform' }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 md:hidden"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-accent">Scroll</span>
            <ChevronDown className="text-accent" size={16} strokeWidth={3} />
          </motion.div>
        </div>
      </section>

      {/* Page 2: Hero Content & Thumbnails - Overlaying Section */}
      <section className="relative z-10 bg-bg shadow-[0_-30px_60px_rgba(0,0,0,0.6)] border-t border-ink/5">
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] border-b border-ink/10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ willChange: 'transform' }}
            className="flex flex-col justify-center px-6 md:px-12 lg:px-24 py-16 md:py-28 relative"
          >
            <div className="italic text-sm md:text-xl mb-4 md:mb-6 text-accent font-medium tracking-wide">
              Official New Era Retailer
            </div>
            <h1 className="text-[clamp(40px,10vw,120px)] leading-[0.85] tracking-[-0.04em] font-black uppercase mb-8 md:mb-12 text-ink">
              Headify<br />Kenya
            </h1>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                className="btn-primary"
                onClick={() => window.scrollTo({ top: document.getElementById('collection')?.offsetTop, behavior: 'smooth' })}
              >
                Shop Collection
              </button>
            </div>
            
            <p className="mt-12 md:absolute md:bottom-12 md:left-12 lg:left-24 italic text-[11px] md:text-sm text-muted max-w-xs opacity-70">
              Authentic 59FIFTY & 9FORTY silhouettes. Delivered nationwide.
            </p>
          </motion.div>

          <div className="flex flex-col">
            <div className="flex-grow bg-showcase/50 p-10 flex items-center justify-center">
               <p className="text-muted italic text-center max-w-xs">
                 Crafted for the streets. Designed for the iconic.
               </p>
            </div>
            {/* Thumbnail Row - Perfectly responsive grid */}
            <div className="h-[140px] md:h-[180px] grid grid-cols-3 border-t border-ink/10 bg-bg">
              <div className="border-r border-ink/10 flex flex-col items-center justify-center p-4 md:p-5 hover:bg-showcase transition-colors cursor-default group">
                <div className="w-12 h-8 md:w-16 md:h-10 bg-white mb-2 md:mb-3 rounded-sm shadow-sm group-hover:scale-110 transition-transform will-change-transform" />
                <div className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-muted">Fitted</div>
              </div>
              <div className="border-r border-ink/10 flex flex-col items-center justify-center p-4 md:p-5 hover:bg-showcase transition-colors cursor-default group">
                <div className="w-12 h-8 md:w-16 md:h-10 bg-[#2C3E50] mb-2 md:mb-3 rounded-sm shadow-sm group-hover:scale-110 transition-transform will-change-transform" />
                <div className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-muted">Snapback</div>
              </div>
              <div className="flex flex-col items-center justify-center p-4 md:p-5 hover:bg-showcase transition-colors cursor-default group">
                <div className="w-12 h-8 md:w-16 md:h-10 bg-[#7F8C8D] mb-2 md:mb-3 rounded-sm shadow-sm group-hover:scale-110 transition-transform will-change-transform" />
                <div className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-muted">A-Frame</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
