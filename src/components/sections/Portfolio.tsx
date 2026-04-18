import React from 'react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const images = [
  'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800',
];

export const Portfolio = () => {
  return (
    <section id="gallery" className="py-24 bg-white/[0.02]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
             <ScrollReveal>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Our <span className="text-gradient">Portfolio</span></h2>
                <p className="text-foreground/60 text-lg">
                  A glimpse into the extraordinary celebrations we have brought to life. Quality and innovation in every detail.
                </p>
             </ScrollReveal>
          </div>
          <ScrollReveal delay={200}>
            <button className="text-primary font-bold hover:underline">View All Projects</button>
          </ScrollReveal>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((src, idx) => (
            <ScrollReveal key={idx} delay={idx * 100}>
              <div className="relative overflow-hidden rounded-3xl group cursor-pointer border border-white/10 shadow-lg">
                <img 
                  src={src} 
                  alt={`Project ${idx + 1}`} 
                  className="w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                    <p className="text-white/60 text-sm font-medium mb-2 uppercase tracking-widest">Category</p>
                    <h4 className="text-white text-2xl font-bold">Event Title Here</h4>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
