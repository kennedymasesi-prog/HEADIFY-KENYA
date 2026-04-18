import React from 'react';
import { Instagram, Music2, Twitter, MessageCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Brand */}
          <div className="flex flex-col gap-4">
            <div className="font-heading font-black text-3xl tracking-tighter text-[#0A0A0A]">HEADIFY</div>
            <p className="text-[#555555] text-sm leading-relaxed italic">
              Kenya’s premium destination for authentic New Era headwear. Established 2020.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-[#0A0A0A]">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <a href="#" className="text-[#555555] text-sm hover:text-accent transition-colors">Home</a>
              <a href="#collection" className="text-[#555555] text-sm hover:text-accent transition-colors">Shop</a>
              <a href="#" className="text-[#555555] text-sm hover:text-accent transition-colors">About</a>
            </nav>
          </div>

          {/* Column 3: Contact */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-[#0A0A0A]">Contact</h4>
            <a 
              href="https://wa.me/yournumber" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white px-6 py-3 rounded-none flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-opacity w-fit"
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
            </a>
          </div>

          {/* Column 4: Socials */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-[#0A0A0A]">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="text-[#555555] hover:text-accent transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-[#555555] hover:text-accent transition-colors"><Music2 size={20} /></a>
              <a href="#" className="text-[#555555] hover:text-accent transition-colors"><Twitter size={20} /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col items-center gap-4 text-center">
          <p className="text-[#A0A0A0] text-[10px] uppercase tracking-widest">
            © 2025 HEADIFY KENYA. ALL RIGHTS RESERVED.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-2 text-[#A0A0A0] text-[10px] tracking-widest font-bold">
            <span className="uppercase tracking-widest">DESIGNED BY KM9 HOLDINGS — CONTACT DESIGNER AT </span>
            <a href="mailto:km9holdings@yahoo.com" className="lowercase hover:text-accent transition-colors">km9holdings@yahoo.com</a>
            <div className="inline-flex items-center justify-center w-5 h-5 bg-[#6001D2] rounded-full shadow-sm hover:scale-110 transition-transform">
              <span className="text-white text-[10px] font-black italic select-none">Y!</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
