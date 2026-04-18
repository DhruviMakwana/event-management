'use client';

import React from 'react';
import { MessageCircle, PhoneCall } from 'lucide-react';

export const FloatingActions = () => {
  return (
    <>
      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/1234567890" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[60] w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all animate-bounce-slow"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={32} />
      </a>

      {/* Mobile Sticky Call CTA */}
      <div className="md:hidden fixed bottom-0 left-0 w-full z-[60] p-4 bg-gradient-to-t from-background to-transparent pointer-events-none">
        <a 
          href="tel:+1234567890" 
          className="pointer-events-auto flex items-center justify-center gap-2 w-full bg-primary text-white py-4 rounded-2xl font-bold shadow-2xl active:scale-95 transition-all"
        >
          <PhoneCall size={20} />
          Call Now for Booking
        </a>
      </div>

      <style jsx global>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};
