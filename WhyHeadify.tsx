import React from 'react';
import { motion } from 'motion/react';

const values = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 24 24" className="text-accent">
        <path d="m20.42 6.11-7.97-4c-.28-.14-.62-.14-.9 0l-7.97 4c-.31.15-.51.45-.55.79-.01.11-.96 10.76 8.55 15.01a.98.98 0 0 0 .82 0C21.91 17.66 20.97 7 20.95 6.9a.98.98 0 0 0-.55-.79ZM12 19.9C5.26 16.63 4.94 9.64 5 7.64l7-3.51 7 3.51c.04 1.99-.33 9.02-7 12.26"></path>
        <path d="m11 12.59-1.29-1.3-1.42 1.42 2.71 2.7 4.71-4.7-1.42-1.42z"></path>
      </svg>
    ),
    title: 'Authenticity',
    description: '100% genuine New Era caps. No fakes.'
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 24 24" className="text-accent">
        <path d="m20.26,15.47s-.06-.04-.1-.05c-.4-.22-.84-.32-1.29-.37l-1.08-7.05h1.22c.55,0,1-.45,1-1v-2c0-.55-.45-1-1-1h-1.89c-.41-1.19-1.53-2-2.83-2h-2.28v2h2.28c.5,0,.91.36.99.85l1.62,10.54c-.46.24-.87.57-1.19,1-.14.19-.25.39-.36.6h-2.35v-8c0-.55-.45-1-1-1h-5c-2.76,0-5,2.24-5,5v5c0,.55.45,1,1,1h1.05c.25,1.69,1.69,3,3.45,3s3.2-1.31,3.45-3h4.1c.25,1.69,1.69,3,3.45,3,1.93,0,3.5-1.57,3.5-3.5,0-1.24-.67-2.4-1.74-3.03Zm-12.76,4.53c-.83,0-1.5-.67-1.5-1.5,0-.11.01-.22.03-.29.05-.23.14-.45.27-.61.11-.15.25-.26.4-.36,0,0,0,0,.01,0,.3-.18.65-.25.99-.21.02,0,.04,0,.07,0,.16.03.32.08.47.16.02.01.04.02.06.03.35.23.59.57.67.96.02.1.03.21.03.31,0,.83-.67,1.5-1.5,1.5Zm3.5-3h-.34c-.08-.17-.18-.34-.3-.5-.03-.04-.06-.07-.08-.11-.11-.14-.23-.28-.36-.4-.04-.04-.09-.08-.13-.12-.17-.15-.34-.28-.54-.4-.03-.02-.07-.04-.1-.05-.5-.27-1.07-.42-1.66-.42-1.11,0-2.13.51-2.79,1.38-.15.19-.27.39-.38.62h-.34v-4c0-1.65,1.35-3,3-3h4v7Zm7.5,3c-.83,0-1.5-.67-1.5-1.5,0-.32.11-.64.3-.9.29-.38.73-.6,1.2-.6.26,0,.52.07.74.19.02.01.04.02.07.04.43.28.7.76.7,1.27,0,.83-.67,1.5-1.5,1.5Z"/>
      </svg>
    ),
    title: 'Delivery',
    description: 'Fast shipping across Kenya. Track your order.'
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 24 24" className="text-accent">
        <path d="M20 3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2M4 19V5h16v3h-6c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2h6v3zm16-9v4h-6v-4z"></path>
      </svg>
    ),
    title: 'Price',
    description: 'Flat 1000-1500 KSH per cap. No hidden fees.'
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 24 24" className="text-accent">
        <path d="M21.21 8.11c-.25-.59-.56-1.16-.92-1.7-.36-.53-.77-1.03-1.22-1.48s-.95-.86-1.48-1.22c-.54-.36-1.11-.67-1.7-.92-.6-.26-1.24-.45-1.88-.58-1.32-.27-2.71-.27-4.03 0-.64.13-1.27.33-1.88.58-.59.25-1.16.56-1.7.92-.53.36-1.03.77-1.48 1.22-.17.17-.32.35-.48.52L1.99 3v6h6L5.86 6.87c.15-.18.31-.36.48-.52.36-.36.76-.69 1.18-.98.43-.29.89-.54 1.36-.74.43-.29.89-.54 1.36-.74.48-.2.99-.36 1.5-.47a8 8 0 0 1 4.73.47c.47.2.93.45 1.36.74.42.29.82.62 1.18.98s.69.76.98 1.18c.29.43.54.89.74 1.36.2.48.36.99.47 1.5.11.53.16 1.07.16 1.61a7.85 7.85 0 0 1-.63 3.11c-.2.47-.45.93-.74 1.36-.2.42-.62.82-.98 1.18s-.76.69-1.18.98c-.43.29-.89.54-1.36.74-.48.2-.99.36-1.5.47a8 8 0 0 1-4.73-.47c-.47-.2-.93-.45-1.36-.74-.42-.29-.82-.62-1.18-.98s-.69-.76-.98-1.18c-.29-.43-.54-.89-.74-1.36-.2-.48-.36-.99-.47-1.5A8 8 0 0 1 3.99 12h-2c0 .68.07 1.36.2 2.01.13.64.33 1.27.58 1.88.25.59.56 1.16.92 1.7.36.53.77 1.03 1.22 1.48s.95.86 1.48 1.22c.54.36 1.11.67 1.7.92.6.26 1.24.45 1.88.58.66.13 1.34.2 2.01.2s1.35-.07 2.01-.2c.64-.13 1.27-.33 1.88-.58.59-.25 1.16-.56 1.7-.92.53-.36 1.03-.77 1.48-1.22s.86-.95 1.22-1.48c.36-.54.67-1.11.92-1.7.26-.6.45-1.24.58-1.88.13-.66.2-1.33.2-2.01s-.07-1.36-.2-2.01c-.13-.64-.33-1.27-.58-1.88Z"></path>
      </svg>
    ),
    title: 'Returns',
    description: 'Easy 7-day returns. Peace of mind.'
  }
];

export const WhyHeadify: React.FC = () => {
  return (
    <section className="bg-white py-20 md:py-32">
      <div className="container mx-auto px-6">
        <h2 className="text-[clamp(32px,6vw,64px)] font-heading font-black text-[#0A0A0A] mb-16 text-center uppercase tracking-tighter leading-none">
          Why Headify
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 border border-gray-200 bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {value.icon}
              </div>
              <h3 className="text-xl font-heading font-bold text-[#111827] mb-2 uppercase tracking-tight">
                {value.title}
              </h3>
              <p className="text-[#4B5563] text-sm leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
