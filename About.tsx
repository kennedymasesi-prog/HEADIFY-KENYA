import React from 'react';
import { motion } from 'motion/react';

export const About: React.FC = () => {
  return (
    <section className="container mx-auto px-6 py-12 md:py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{ willChange: 'transform' }}
        className="max-w-3xl border-l-2 border-accent pl-5 md:pl-7"
      >
        <h2 className="text-2xl md:text-4xl font-semibold tracking-tight mb-3 md:mb-4 text-ink">
          Heritage. Precision. Identity.
        </h2>
        <p className="text-base md:text-xl leading-relaxed text-muted italic">
          HEADIFY partners exclusively with New Era — the iconic 59FIFTY and 9FORTY. Every cap is a statement of authenticity. We bring you the finest headwear at unmatched value, straight to Kenya.
        </p>
        <div className="mt-7">
          <button className="btn-white">
            Discover the story →
          </button>
        </div>
      </motion.div>
    </section>
  );
};
