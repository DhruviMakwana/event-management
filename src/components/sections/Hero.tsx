import React from 'react';
import { Sparkles, ArrowRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Blobs */}
      <div className="blob bg-primary/20 top-[-100px] left-[-100px] animate-pulse-slow"></div>
      <div className="blob bg-secondary/20 bottom-[-100px] right-[-100px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      <div className="blob bg-accent/20 top-[20%] right-[10%] animate-pulse-slow" style={{ animationDelay: '4s' }}></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 border-primary/20">
              <Sparkles size={16} className="text-secondary animate-pulse" />
              <span className="text-sm font-medium tracking-wide uppercase">Premier Event Planners</span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8">
              We Create <span className="text-gradient">Unforgettable</span> Events
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <p className="text-xl md:text-2xl text-foreground/60 mb-12 max-w-2xl mx-auto">
              Weddings, Corporate Events, Birthdays & Luxury Celebrations designed with passion and precision.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={600}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button variant="primary" size="lg" className="group">
                Book Free Consultation
                <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="outline" size="lg">
                View Our Work
              </Button>
            </div>
          </ScrollReveal>

          {/* Floating Elements */}
          <div className="mt-16 relative flex justify-center">
             <ScrollReveal delay={800} className="w-full max-w-4xl">
                <div className="glass rounded-[2rem] aspect-video relative overflow-hidden group shadow-2xl border-white/10">
                    <img 
                        src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=2069" 
                        alt="Event luxury" 
                        className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <button className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 hover:scale-110 active:scale-90 transition-all shadow-2xl animate-float">
                            <Play size={32} fill="currentColor" />
                        </button>
                    </div>
                </div>
             </ScrollReveal>
             
             {/* Decorative floating labels */}
             <div className="absolute top-10 -left-10 animate-float md:block hidden">
                <div className="glass px-6 py-3 rounded-2xl border-white/10 shadow-xl">
                    <span className="text-sm font-bold">500+ Events Done</span>
                </div>
             </div>
             <div className="absolute bottom-20 -right-10 animate-float md:block hidden" style={{ animationDelay: '1s' }}>
                <div className="glass px-6 py-3 rounded-2xl border-white/10 shadow-xl">
                    <span className="text-sm font-bold">Award Winning Agency</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};
