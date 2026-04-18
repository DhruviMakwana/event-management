"use client";

import { motion } from "framer-motion";
import { Search, Calendar, Ticket } from "lucide-react";

const steps = [
  {
    icon: <Search size={24} />,
    title: "Discover Events",
    desc: "Explore a curated collection of premium events, from underground jazz clubs to global tech summits.",
  },
  {
    icon: <Calendar size={24} />,
    title: "Select & Personalize",
    desc: "Choose your dates, seating, and special requirements with our elegant and intuitive interface.",
  },
  {
    icon: <Ticket size={24} />,
    title: "Instant Booking",
    desc: "Secure your place with our seamless payment flow and receive your digital member pass instantly.",
  },
];

export default function HowItWorks() {
  return (
    <section className="how-it-works-section">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="section-label">Process</span>
          <h2 className="section-title">How its work.</h2>
        </div>

        <div className="step-grid">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="step-card"
            >
              <span className="step-number">{index + 1}</span>
              <div className="step-icon-wrapper">
                {step.icon}
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
