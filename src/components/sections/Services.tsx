import React from 'react';
import { Heart, Briefcase, PartyPopper, Disc, Users, Palette } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const services = [
  {
    title: 'Wedding Planning',
    desc: 'From fairy-tale ceremonies to grand receptions, we handle every detail of your special day.',
    icon: <Heart size={32} />,
    color: 'from-pink-500/20 to-primary/20',
  },
  {
    title: 'Corporate Events',
    desc: 'Professional management for conferences, product launches, and gala dinners.',
    icon: <Briefcase size={32} />,
    color: 'from-blue-500/20 to-accent/20',
  },
  {
    title: 'Birthday Parties',
    desc: 'Themed celebrations that create lasting memories for guests of all ages.',
    icon: <PartyPopper size={32} />,
    color: 'from-yellow-500/20 to-secondary/20',
  },
  {
    title: 'Concert Management',
    desc: 'Technical production, stage management, and logistics for high-energy music events.',
    icon: <Disc size={32} />,
    color: 'from-purple-500/20 to-primary/20',
  },
  {
    title: 'Private Events',
    desc: 'Intimate gatherings, anniversaries, and VIP parties with a personal touch.',
    icon: <Users size={32} />,
    color: 'from-green-500/20 to-accent/20',
  },
  {
    title: 'Decoration & Styling',
    desc: 'Exquisite floral arrangements, lighting designs, and bespoke decor concepts.',
    icon: <Palette size={32} />,
    color: 'from-orange-500/20 to-secondary/20',
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our <span className="text-gradient">Premium</span> Services</h2>
            <p className="text-foreground/60 text-lg">
              We offer a comprehensive range of event management services tailored to exceed your expectations.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <ScrollReveal key={idx} delay={idx * 100}>
              <Card className="h-full group hover:-translate-y-2">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 text-primary transition-transform group-hover:scale-110 group-hover:rotate-6`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-foreground/60 leading-relaxed">
                  {service.desc}
                </p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
