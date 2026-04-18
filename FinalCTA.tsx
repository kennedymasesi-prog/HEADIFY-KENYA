import React from 'react';
import { motion } from 'motion/react';
import { Crown } from 'lucide-react';

export const FinalCTA: React.FC = () => {
  return (
    <section className="container mx-auto px-6 py-8 md:py-10">
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{ willChange: 'transform' }}
        className="bg-showcase rounded-none py-12 md:py-20 px-6 md:px-8 text-center border border-ink/10"
      >
        <h2 className="text-2xl md:text-6xl font-extrabold mb-8 md:mb-10 text-ink uppercase tracking-tighter leading-tight md:leading-none">
          Own the authentic fit.<br className="hidden md:block" /> From 1000-1500 KSH.
        </h2>
        <button className="btn-primary">
          SHOP WITH US 😊 <Crown size={20} />
        </button>
      </motion.div>
    </section>
  );
};
