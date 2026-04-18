"use client";

import { motion } from "framer-motion";

const avatars = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200",
  "https://images.unsplash.com/photo-1506794778242-aff56ffbd67c?q=80&w=200",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200",
];

export default function JoinCTA() {
  return (
    <section className="join-cta-section">
      <div className="cta-grid-bg line-pattern" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="join-cta-card">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="avatar-cluster"
          >
            {avatars.map((url, i) => (
              <img key={i} src={url} alt="Member" className="avatar-img" />
            ))}
            <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center -ml-4 border-4 border-black text-[10px] font-bold">
              +2k
            </div>
          </motion.div>

          <h2 className="join-cta-title">
            Become a <br />
            Member of <br />
            the Society.
          </h2>
          
          <p className="join-cta-desc">
            Join 2,000+ creators and innovators getting early access to the world's most exclusive events.
          </p>

          <div className="cta-btn-wrapper">
            <button className="btn-white">
              Join the Society
              <span>↗</span>
            </button>
            <span className="text-zinc-500 text-sm font-medium">No hidden fees. Premium access only.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
