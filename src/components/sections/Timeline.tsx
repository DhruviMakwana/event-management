import React from 'react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const steps = [
  { title: 'Consultation', desc: 'We start by understanding your vision, preferences, and budget through a free consultation.' },
  { title: 'Planning', desc: 'Developing a comprehensive roadmap, timeline, and vendor selection strategy.' },
  { title: 'Designing', desc: 'Creating bespoke visual concepts, mood boards, and decor mockups for approval.' },
  { title: 'Execution', desc: 'Seamless orchestration of all logistics on the event day by our expert team.' },
  { title: 'Celebration', desc: 'Relax and enjoy your dream event while we handle every minor detail.' },
];

export const Timeline = () => {
  return (
    <section id="process" className="py-24 relative">
      <div className="container mx-auto px-6">
        <ScrollReveal>
           <h2 className="text-4xl md:text-5xl font-bold text-center mb-20">Our <span className="text-gradient">Process</span></h2>
        </ScrollReveal>

        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent md:-translate-x-1/2 opacity-30"></div>

          <div className="space-y-12">
            {steps.map((step, idx) => (
              <ScrollReveal key={idx} delay={idx * 150}>
                <div className={`flex flex-col md:flex-row items-start md:items-center gap-8 ${
                  idx % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}>
                  <div className="w-full md:w-1/2 flex flex-col md:px-12">
                    <div className={`p-8 glass rounded-[2rem] border-white/5 hover:border-primary/20 transition-all ${
                      idx % 2 === 0 ? 'text-left md:text-right' : 'text-left'
                    }`}>
                      <span className="text-primary font-bold text-sm uppercase tracking-[0.3em] mb-2 block">Step 0{idx + 1}</span>
                      <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                      <p className="text-foreground/60 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>

                  {/* Circle */}
                  <div className="absolute left-[20px] md:left-1/2 w-10 h-10 rounded-full bg-background border-4 border-primary z-10 -translate-x-1/2 shadow-[0_0_20px_rgba(124,58,237,0.5)] flex items-center justify-center font-bold text-sm">
                    {idx + 1}
                  </div>

                  <div className="hidden md:block w-1/2"></div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
