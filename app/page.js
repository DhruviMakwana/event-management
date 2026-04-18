"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import EventList from "@/components/EventList";
import HowItWorks from "@/components/HowItWorks";
import Partners from "@/components/Partners";
import JoinCTA from "@/components/JoinCTA";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEventSelect = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setSelectedEvent(null);
    }, 500);
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <EventList onEventSelect={handleEventSelect} />
      <HowItWorks />
      <Partners />
      <JoinCTA />
      <Footer />

      <BookingModal 
        event={selectedEvent} 
        isOpen={isModalOpen} 
        onClose={closeModal} 
      />
    </main>
  );
}
