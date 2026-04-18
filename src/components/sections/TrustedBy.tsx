import React from 'react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const companies = [
  'LUXURY HOTELS', 'TECH CORP', 'FASHION WEEK', 'GLOBAL DINING', 'CITY BANK', 
  'ELITE CARS', 'PREMIUM WATCHES', 'FINE WINES'
];

export const TrustedBy = () => {
  return (
    <section className="py-20 border-y border-white/5 bg-white/[0.02]">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <p className="text-center text-sm font-semibold tracking-[0.2em] text-foreground/40 uppercase mb-12">
            Trusted by the Worlds Most Prestigious Brands
          </p>
        </ScrollReveal>
        
        <div className="relative overflow-hidden flex whitespace-nowrap [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex animate-scroll gap-20 items-center py-4">
            {[...companies, ...companies].map((company, idx) => (
              <span key={idx} className="text-2xl md:text-3xl font-black text-foreground/20 hover:text-primary/50 transition-colors cursor-default select-none tracking-tighter">
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
