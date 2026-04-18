import React from 'react';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const plans = [
  {
    name: 'Basic',
    price: '$1,500',
    desc: 'Perfect for small private gatherings and birthdays.',
    features: ['Up to 50 guests', 'Decor Concept', 'Vendor Coordination', 'On-site Support (4h)'],
    popular: false,
  },
  {
    name: 'Premium',
    price: '$3,500',
    desc: 'Comprehensive planning for weddings and corporate events.',
    features: ['Up to 200 guests', 'Full Event Design', 'Budget Management', 'Unlimited Vendor Meetings', 'Full Day On-site Support'],
    popular: true,
  },
  {
    name: 'Luxury',
    price: 'Custom',
    desc: 'White-glove service for high-end celebrity-style celebrations.',
    features: ['Unlimited Guests', 'Bespoke Concept', 'VIP Concierge', 'International Sourcing', 'Post-event Management'],
    popular: false,
  },
];

export const Pricing = () => {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <ScrollReveal>
             <h2 className="text-4xl md:text-5xl font-bold mb-6">Simple <span className="text-gradient">Pricing</span></h2>
             <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
               Choose a plan that fits your vision. All packages can be customized to your specific needs.
             </p>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <ScrollReveal key={idx} delay={idx * 150} className="h-full">
               <div className={`h-full flex flex-col p-10 rounded-[2.5rem] border transition-all duration-500 relative ${
                 plan.popular ? 'glass border-primary border-2 scale-105 shadow-2xl shadow-primary/20 z-10' : 'glass border-white/5 hover:border-white/10'
               }`}>
                 {plan.popular && (
                   <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
                     Most Popular
                   </span>
                 )}
                 
                 <div className="mb-8 text-center">
                    <h3 className="text-xl font-bold uppercase tracking-widest text-foreground/50 mb-4">{plan.name}</h3>
                    <div className="text-5xl font-black mb-4">{plan.price}</div>
                    <p className="text-sm text-foreground/60 leading-relaxed">{plan.desc}</p>
                 </div>

                 <div className="space-y-4 mb-10 flex-grow">
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm font-medium">
                        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                          <Check size={12} strokeWidth={3} />
                        </div>
                        {feature}
                      </div>
                    ))}
                 </div>

                 <Button variant={plan.popular ? 'primary' : 'outline'} className="w-full">
                    Select Plan
                 </Button>
               </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
