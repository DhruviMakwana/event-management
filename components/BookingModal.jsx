"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, ArrowRight } from "lucide-react";

export default function BookingModal({ event, isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: "", email: "", tickets: 1 });

  if (!event) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleReset = () => {
    setStep(1);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-overlay">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="modal-container"
          >
            <button onClick={handleReset} className="modal-close-btn">
              <X size={20} />
            </button>

            {step === 1 ? (
              <div className="modal-body">
                {/* Left: Event Info Splash */}
                <div className="modal-image-pane">
                  <img src={event.image} alt={event.title} className="modal-image" />
                  <div className="modal-image-overlay">
                    <span className="text-zinc-300 font-bold uppercase tracking-widest text-[10px] mb-4">
                      {event.date} • {event.location}
                    </span>
                    <h2 className="text-4xl font-black text-white leading-tight mb-4">
                      {event.title}
                    </h2>
                    <div className="flex items-center gap-4">
                      <div className="px-4 py-2 bg-white/10 backdrop-blur-md rounded border border-white/20 text-white font-black text-xl">
                        ${event.price}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Booking Form */}
                <div className="modal-info-pane">
                  <h3 className="modal-event-title">Reserve your spot.</h3>
                  <form onSubmit={handleSubmit}>
                    <div className="modal-form-group">
                      <label className="modal-label">Full Name</label>
                      <input
                        required
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="modal-input"
                        placeholder="Alex Johnson"
                      />
                    </div>
                    <div className="modal-form-group">
                      <label className="modal-label">Email Address</label>
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="modal-input"
                        placeholder="alex@example.com"
                      />
                    </div>
                    <div className="modal-form-group">
                      <label className="modal-label">Number of Tickets</label>
                      <input
                        required
                        type="number"
                        min="1"
                        max="10"
                        value={formData.tickets}
                        onChange={(e) => setFormData({ ...formData, tickets: e.target.value })}
                        className="modal-input"
                      />
                    </div>
                    <button type="submit" className="booking-confirm-btn">
                      Confirm Booking
                    </button>
                  </form>
                </div>
              </div>
            ) : (
              <div className="success-message">
                <div className="success-icon">
                  <Check size={32} />
                </div>
                <h2 className="text-4xl font-black mb-4">Booking Successful!</h2>
                <p className="text-zinc-500 font-medium mb-12 max-w-sm mx-auto">
                  A verification email and your digital tickets have been sent to <strong>{formData.email}</strong>.
                </p>
                <div className="flex gap-4 justify-center">
                  <button onClick={handleReset} className="px-8 py-4 bg-black text-white dark:bg-white dark:text-black font-black rounded-lg uppercase tracking-widest text-sm flex items-center gap-2">
                    Back to Events
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
