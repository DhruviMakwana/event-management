'use client';

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const faqs = [
  {
    q: 'How far in advance should I book?',
    a: 'For large weddings and corporate events, we recommend booking 6-12 months in advance. For smaller parties, 2-3 months is usually sufficient.'
  },
  {
    q: 'Do you offer custom packages?',
    a: 'Absolutely! Every event is unique. While we have starting packages, we specialize in creating bespoke solutions tailored to your specific requirements.'
  },
  {
    q: 'Can you work with my preferred vendors?',
    a: 'Yes, we are happy to collaborate with any vendors you have already selected, provided they meet our quality and professional standards.'
  },
  {
    q: 'What happens if there is an emergency on the event day?',
    a: 'Our team is trained in crisis management. We always have contingency plans (Plan B) and on-site coordinators to handle any unforeseen issues seamlessly.'
  },
  {
    q: 'Do you handle destination weddings?',
    a: 'Yes, we have extensive experience in managing destination events across the globe, handling all travel logistics and local coordination.'
  }
];

export const FAQ = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <ScrollReveal>
           <h2 className="text-4xl font-bold text-center mb-16">Frequently Asked <span className="text-gradient">Questions</span></h2>
        </ScrollReveal>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, idx) => (
            <ScrollReveal key={idx} delay={idx * 100}>
               <div className={`glass rounded-2xl overflow-hidden border transition-all duration-300 ${
                 open === idx ? 'border-primary/50 bg-white/[0.05]' : 'border-white/5'
               }`}>
                 <button 
                   className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                   onClick={() => setOpen(open === idx ? null : idx)}
                 >
                   <span className="text-lg font-bold">{faq.q}</span>
                   <div className={`w-8 h-8 rounded-full border border-white/10 flex items-center justify-center transition-transform duration-300 ${
                     open === idx ? 'rotate-180 bg-primary/10 text-primary' : ''
                   }`}>
                     {open === idx ? <Minus size={18} /> : <Plus size={18} />}
                   </div>
                 </button>
                 <div className={`transition-all duration-500 ease-in-out ${
                   open === idx ? 'max-h-[500px] opacity-100 py-6' : 'max-h-0 opacity-0 py-0'
                 }`}>
                    <div className="px-8 text-foreground/60 leading-relaxed border-t border-white/5 pt-6">
                      {faq.a}
                    </div>
                 </div>
               </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
