import React from 'react';
import { Target, Users2, Clock, ShieldCheck, BadgeDollarSign } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const stats = [
  { label: 'Years Experience', value: '10+', icon: <Clock size={40} className="text-primary" /> },
  { label: 'Successful Events', value: '500+', icon: <Target size={40} className="text-secondary" /> },
  { label: 'Creative Experts', value: '25+', icon: <Users2 size={40} className="text-accent" /> },
  { label: 'Premium Partners', value: '100+', icon: <ShieldCheck size={40} className="text-primary" /> },
];

const features = [
  {
    title: 'End-to-End Management',
    desc: 'We handle everything from the initial concept to the final execution, ensuring a stress-free experience.'
  },
  {
    title: 'Budget Friendly Packages',
    desc: 'Luxury doesnt always mean expensive. We offer competitive pricing without compromising on quality.'
  },
  {
    title: 'Bespoke Design',
    desc: 'Each event is unique. Our creative team designs custom themes that reflect your personal style.'
  }
];

export const WhyChooseUs = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
             <ScrollReveal>
                <h2 className="text-4xl md:text-5xl font-bold mb-8">Why <span className="text-gradient">Choose Us</span>?</h2>
                <div className="space-y-8">
                  {features.map((f, i) => (
                    <div key={i} className="flex gap-4 p-6 glass rounded-2xl border-white/5 hover:border-primary/20 transition-colors">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <BadgeDollarSign size={24} className="text-primary" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">{f.title}</h4>
                        <p className="text-foreground/60">{f.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
             </ScrollReveal>
          </div>

          <div className="order-1 lg:order-2 grid grid-cols-2 gap-6">
            {stats.map((stat, idx) => (
              <ScrollReveal key={idx} delay={idx * 150} className="h-full">
                <div className="glass h-full p-8 rounded-[2rem] flex flex-col items-center justify-center text-center border-white/5 group hover:border-primary/30 transition-all">
                  <div className="mb-4 transform group-hover:scale-110 transition-transform text-primary">
                    {stat.icon}
                  </div>
                  <div className="text-4xl font-black mb-2 text-gradient">{stat.value}</div>
                  <div className="text-sm font-medium text-foreground/50 uppercase tracking-widest">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
