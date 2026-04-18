import React from 'react';
import { Calendar, Globe, Mail, Phone, Users, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="pt-24 pb-12 border-t border-white/5 bg-white/[0.01]">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-8 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                <Calendar size={24} />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                Event<span className="text-primary">Lux</span>
              </span>
            </a>
            <p className="text-foreground/50 leading-relaxed mb-8">
              Creating world-class celebrations with elegance and precision. Your dream event, delivered beyond expectation.
            </p>
            <div className="flex gap-4">
              {[Globe, Mail, Phone, Users].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary hover:text-white hover:-translate-y-1 transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4 text-foreground/50">
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-primary transition-colors">Portfolio</a></li>
              <li><a href="#pricing" className="hover:text-primary transition-colors">Pricing</a></li>
              <li><a href="#process" className="hover:text-primary transition-colors">Event Process</a></li>
              <li><a href="#faq" className="hover:text-primary transition-colors">FAQs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Services</h4>
            <ul className="space-y-4 text-foreground/50">
              <li className="hover:text-primary transition-colors cursor-pointer">Wedding Planning</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Corporate Gala</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Themed Birthdays</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Concert Production</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Private Dinners</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Newsletter</h4>
            <p className="text-foreground/50 mb-6 italic">Subscribe to get tips on event planning and exclusive offers.</p>
            <div className="relative">
               <input 
                 type="email" 
                 placeholder="Your email"
                 className="w-full bg-white/[0.03] border border-white/10 rounded-full px-6 py-3 pr-12 focus:border-primary outline-none transition-all"
               />
               <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center hover:scale-110 transition-transform">
                  <Calendar size={14} />
               </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
           <p className="text-sm text-foreground/40">
             © 2026 EventLux Management. All Rights Reserved.
           </p>
           <div className="flex items-center gap-2 text-sm text-foreground/40">
              Developed with <Heart size={14} className="text-secondary fill-secondary" /> for extraordinary events.
           </div>
        </div>
      </div>
    </footer>
  );
};
