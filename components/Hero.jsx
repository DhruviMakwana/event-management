"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero-section">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 opacity-20 dot-grid" />
      <div className="absolute top-40 right-10 w-64 h-64 line-pattern opacity-10" />

      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side: Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="tagline">All the fun starts here.</span>
          <h1 className="hero-title">
            Book your <br />
            Tickets for <br />
            <span className="not-italic">Event!</span>
          </h1>
          
          <ul className="benefit-list">
            <li className="benefit-item">
              <span className="benefit-dot" />
              Safe, Secure. Reliable ticketing.
            </li>
            <li className="benefit-item">
              <span className="benefit-dot" />
              Your ticket to live entertainment!
            </li>
          </ul>
          
          <button className="btn-black group">
            Lorem fast
            <span style={{ fontSize: '0.8rem', marginLeft: '0.5rem' }}>↗</span>
          </button>
        </motion.div>

        {/* Right Side: Staggered Image Grid */}
        <div className="image-grid hidden lg:block">
          {/* Decorative shapes */}
          <div className="deco-shape -top-10 -right-10 w-40 h-40 bg-zinc-100 rounded-lg animate-pulse" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 dot-grid opacity-40 -z-20" />

          <div className="grid grid-cols-2 gap-4 h-full">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid-card mt-12 h-64"
            >
              <img src="https://images.unsplash.com/photo-1540575861501-7ad0586398ef?q=80&w=600" className="grid-image" alt="Festival Crowd" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="grid-card h-80"
            >
              <img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=600" className="grid-image" alt="Party" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid-card -mt-12 h-80"
            >
              <img src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=600" className="grid-image" alt="DJ Set" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="grid-card h-64"
            >
              <img src="https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=600" className="grid-image" alt="Conference" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
