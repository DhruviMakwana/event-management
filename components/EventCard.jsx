"use client";

import { motion } from "framer-motion";

export default function EventCard({ event, onSelect }) {
  const isPast = event.status === "Past";

  return (
    <div className={`event-card ${isPast ? "opacity-70 grayscale-[0.5]" : ""}`} onClick={!isPast ? onSelect : undefined}>
      <div className="card-image-wrapper">
        <img src={event.image} alt={event.title} className="card-image" />
        <span className="card-badge">{event.category}</span>
      </div>

      <div className="card-content">
        <div className="event-meta">
          <span>{new Date(event.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}</span>
          <span className="truncate">{event.location}</span>
        </div>
        <h3 className="event-card-title">{event.title}</h3>
        <p className="event-card-desc">{event.description}</p>
        
        <div className="card-footer">
          <span className="event-price">{event.price === 0 ? "FREE" : `$${event.price}`}</span>
          <button className="book-btn-small">
            {isPast ? "Event Ended" : "Book Now"}
            {!isPast && <span style={{ fontSize: '0.7rem' }}>↗</span>}
          </button>
        </div>
      </div>
    </div>
  );
}
