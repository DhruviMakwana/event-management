'use client';

import React, { useState, useEffect } from 'react';
import { Quote, Star } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const testimonials = [
  {
    name: 'Sarah & Michael',
    role: 'Bride & Groom',
    content: 'They made our wedding day absolutely magical. Every detail was perfect beyond our expectations!',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    name: 'James Wilson',
    role: 'CEO, TechCorp',
    content: 'The product launch was a massive success. Professional, organized, and truly creative team.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=james'
  },
  {
    name: 'Elena Rodriguez',
    role: 'Private Client',
    content: 'The attention to detail and personalized service is unmatched. Highly recommended for any event.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=elena'
  }
];

export const Testimonials = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-white/[0.02] relative overflow-hidden">
      <div className="container mx-auto px-6">
        <ScrollReveal>
           <h2 className="text-4xl font-bold text-center mb-16">What Our <span className="text-gradient">Clients Says</span></h2>
        </ScrollReveal>

        <div className="max-w-4xl mx-auto relative">
           <div className="relative h-[400px] md:h-[300px]">
             {testimonials.map((t, idx) => (
               <div 
                 key={idx}
                 className={`absolute inset-0 transition-all duration-1000 flex flex-col items-center text-center p-8 glass rounded-[3rem] border-white/10 ${
                   idx === active ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-full scale-90 pointer-events-none'
                 }`}
               >
                 <Quote size={48} className="text-primary/20 mb-6" />
                 <div className="flex gap-1 mb-6">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#7C3AED" className="text-primary" />
                    ))}
                 </div>
                 <p className="text-xl md:text-2xl font-medium mb-8 italic">"{t.content}"</p>
                 <div className="flex items-center gap-4 text-left">
                    <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full border-2 border-primary/20" />
                    <div>
                       <h4 className="font-bold text-lg">{t.name}</h4>
                       <p className="text-sm text-foreground/50">{t.role}</p>
                    </div>
                 </div>
               </div>
             ))}
           </div>

           {/* Dots */}
           <div className="flex justify-center gap-3 mt-12">
              {testimonials.map((_, i) => (
                <button 
                  key={i}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    i === active ? 'bg-primary w-8' : 'bg-white/20'
                  }`}
                  onClick={() => setActive(i)}
                />
              ))}
           </div>
        </div>
      </div>
    </section>
  );
};
