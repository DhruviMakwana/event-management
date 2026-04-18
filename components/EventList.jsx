"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import EventCard from "./EventCard";
import { events } from "@/data/events";

export default function EventList({ onEventSelect }) {
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...new Set(events.map((e) => e.category))];

  const filteredEvents = filter === "All" 
    ? events 
    : events.filter((e) => e.category === filter);

  return (
    <section id="events" className="event-list-section">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <span className="section-label">Discover</span>
          <h2 className="section-title">
            Featured events <br />
            happening now.
          </h2>

          <div className="filter-container">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`filter-btn ${filter === cat ? "active" : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="event-grid">
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((event) => (
              <motion.div
                key={event.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <EventCard event={event} onSelect={() => onEventSelect(event)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
