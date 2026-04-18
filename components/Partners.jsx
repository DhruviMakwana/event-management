"use client";

import { motion } from "framer-motion";

const partners = [
  { name: "Global", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
  { name: "Vogue", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Vogue_logo.svg" },
  { name: "Apple", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" },
  { name: "Tesla", logo: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg" },
  { name: "Forbes", logo: "https://upload.wikimedia.org/wikipedia/commons/0/04/Forbes_logo.svg" },
];

export default function Partners() {
  return (
    <section className="partners-section">
      <div className="container mx-auto px-6">
        <h3 className="partners-title">Powering events for the world's most innovative brands</h3>
        <div className="partners-flex">
          {partners.map((partner, index) => (
            <motion.img
              key={partner.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.3 }}
              whileHover={{ opacity: 1, scale: 1.1 }}
              transition={{ delay: index * 0.1 }}
              src={partner.logo}
              alt={partner.name}
              className="partner-logo"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
