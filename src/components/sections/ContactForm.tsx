'use client';

import React from 'react';
import { Send, Phone, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export const ContactForm = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="glass rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl">
          <div className="grid lg:grid-cols-2">
            {/* Contact Info */}
            <div className="p-12 lg:p-16 bg-gradient-to-br from-primary via-secondary to-accent text-white flex flex-col justify-between">
              <div>
                <h2 className="text-4xl font-bold mb-6 italic">Let’s Plan Your Dream Event Today</h2>
                <p className="text-white/80 text-lg mb-12">
                  Have a question or ready to start planning? Fill out the form and our team will get back to you within 24 hours.
                </p>

                <div className="space-y-8">
                  <div className="flex items-center gap-6 group">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-white/60 mb-1">Call Us</p>
                      <p className="text-xl font-bold">+1 (234) 567-890</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 group">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-white/60 mb-1">Email Us</p>
                      <p className="text-xl font-bold">hello@eventlux.com</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 group">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-white/60 mb-1">Visit Us</p>
                      <p className="text-xl font-bold">123 Luxury Ave, Manhattan, NY</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-16 pt-8 border-t border-white/10 flex gap-6">
                 {/* Social links placeholder names */}
                 <span className="font-bold cursor-pointer hover:underline">Instagram</span>
                 <span className="font-bold cursor-pointer hover:underline">LinkedIn</span>
                 <span className="font-bold cursor-pointer hover:underline">Pinterest</span>
              </div>
            </div>

            {/* Form */}
            <div className="p-12 lg:p-16 bg-background">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-widest text-foreground/50">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-6 py-4 focus:border-primary outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-widest text-foreground/50">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-6 py-4 focus:border-primary outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-widest text-foreground/50">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="+1 (234) 567"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-6 py-4 focus:border-primary outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-widest text-foreground/50">Event Type</label>
                    <select className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-6 py-4 focus:border-primary outline-none transition-all appearance-none cursor-pointer">
                      <option>Wedding</option>
                      <option>Corporate</option>
                      <option>Birthday</option>
                      <option>Private Party</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-foreground/50">Event Date</label>
                  <input 
                    type="date" 
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-6 py-4 focus:border-primary outline-none transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-foreground/50">Message</label>
                  <textarea 
                    rows={4}
                    placeholder="Tell us about your dream event..."
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-6 py-4 focus:border-primary outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <Button variant="primary" size="lg" className="w-full group">
                  Send Inquiry 
                  <Send size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
