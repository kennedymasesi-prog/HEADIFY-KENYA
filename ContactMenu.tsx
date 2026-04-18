import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Instagram, Facebook, Music2, X, Plus } from 'lucide-react';

const contactPlatforms = [
  {
    name: 'WhatsApp',
    icon: <MessageCircle size={20} />,
    color: '#25D366',
    url: 'https://wa.me/254798094394',
  },
  {
    name: 'Instagram',
    icon: <Instagram size={20} />,
    color: '#E4405F',
    url: 'https://www.instagram.com/head_ify?igsh=MXYyOTBwcGg2dDR0Ng==',
  },
  {
    name: 'TikTok',
    icon: <Music2 size={20} />,
    color: '#000000',
    url: 'https://www.tiktok.com/@headify6?_r=1&_t=ZS-95anbCaVPs8',
  },
  {
    name: 'Facebook',
    icon: <Facebook size={20} />,
    color: '#1877F2',
    url: 'https://www.facebook.com/share/1GmyBChmF4/',
  },
];

export const ContactMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="!fixed !bottom-[20px] !right-[20px] !z-[99999] flex flex-col items-end gap-4 pointer-events-none"
      style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 99999 }}
    >
      <AnimatePresence>
        {isOpen && (
          <div className="flex flex-col items-end gap-3 mb-2 pointer-events-auto">
            {contactPlatforms.map((platform, index) => (
              <motion.a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.5, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.5, x: 20 }}
                transition={{ 
                  delay: (contactPlatforms.length - 1 - index) * 0.05,
                  type: 'spring',
                  stiffness: 260,
                  damping: 20 
                }}
                className="flex items-center gap-3 bg-white shadow-2xl rounded-full pl-4 pr-1 py-1 border border-gray-100 group hover:border-accent transition-all"
                style={{ originX: 1, willChange: 'transform, opacity' }}
              >
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#0A0A0A]">
                  {platform.name}
                </span>
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-transform group-hover:scale-110"
                  style={{ backgroundColor: platform.color }}
                >
                  {platform.icon}
                </div>
              </motion.a>
            ))}
          </div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        initial={false}
        animate={{ rotate: isOpen ? 45 : 0 }}
        style={{ willChange: 'transform' }}
        className="w-16 h-16 bg-[#0A0A0A] text-accent rounded-full flex items-center justify-center shadow-2xl border border-accent/20 cursor-pointer pointer-events-auto hover:bg-[#1A1A1A] transition-colors relative"
      >
        <Plus size={32} strokeWidth={2.5} />
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute -top-1 -right-1 w-5 h-5 bg-accent rounded-full border-4 border-bg flex items-center justify-center"
          >
            <div className="w-1.5 h-1.5 bg-bg rounded-full animate-ping" />
          </motion.div>
        )}
      </motion.button>
    </div>
  );
};
