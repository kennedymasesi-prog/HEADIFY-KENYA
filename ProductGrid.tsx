import React from 'react';
import { motion } from 'motion/react';

// ✅ Direct imports — Vite bundles these, they ALWAYS work in AI Studio
import cap1 from '../assets/CAP_1.png';
import cap2 from '../assets/CAP_2.png';
import cap3 from '../assets/CAP_3.png';
import cap4 from '../assets/CAP_4.png';

const products = [
  {
    id: 1,
    name: 'New Era SF Giants',
    description: 'Forest green crown, black brim — All Star Game',
    price: '1000-1500',
    image: cap1
  },
  {
    id: 2,
    name: 'New Era Fear Of God Pack',
    description: 'Black, olive & purple fitted stack — limited',
    price: '1000-1500',
    image: cap2
  },
  {
    id: 3,
    name: 'New Era Corduroy Pack',
    description: 'Olive, burgundy, navy & pink — pastel tones',
    price: '1000-1500',
    image: cap3
  },
  {
    id: 4,
    name: 'New Era USA Fitted Stack',
    description: 'Royal blue, black & red — classic americana',
    price: '1000-1500',
    image: cap4
  }
];

export const ProductGrid: React.FC = () => {
  return (
    <section id="collection" className="container mx-auto px-4 sm:px-6 py-12 md:py-28">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-16 gap-4">
        <div>
          <h2 className="text-[clamp(28px,5vw,56px)] font-black tracking-tight mb-3 text-ink uppercase leading-none">
            New Era Collection
          </h2>
          <p className="text-muted max-w-xl italic text-sm md:text-lg opacity-80">
            Official licensed fitted & snapback caps. All at{' '}
            <strong className="text-accent not-italic">1000-1500 KSH</strong> —{' '}
            <span className="text-urgency font-bold">limited stock</span>.
          </p>
        </div>
        <div className="hidden md:block">
          <button className="btn-outline">FILTER BY STYLE</button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-10">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            style={{ willChange: 'transform' }}
            className="bg-showcase rounded-none overflow-hidden border border-ink/10 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg group cursor-pointer"
          >
            <div className="aspect-square overflow-hidden bg-showcase relative">
              <img
                src={product.image}
                alt={product.name}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                width={600}
                height={600}
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
              />
              <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-300" />
            </div>

            <div className="p-2.5 sm:p-3 md:p-5">
              <h3 className="text-[10px] sm:text-xs md:text-base lg:text-lg font-bold mb-1 text-accent uppercase tracking-tight line-clamp-1">
                {product.name}
              </h3>
              <p className="text-muted text-[9px] sm:text-[10px] md:text-xs italic line-clamp-1 hidden sm:block">
                {product.description}
              </p>
              <div className="mt-1.5 md:mt-3 text-base md:text-2xl font-light text-accent">
                {product.price}{' '}
                <small className="text-[9px] sm:text-[10px] md:text-sm font-semibold text-metadata">KSH</small>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-8">
        <button className="btn-outline">VIEW MORE OPTIONS</button>
      </div>
    </section>
  );
};
