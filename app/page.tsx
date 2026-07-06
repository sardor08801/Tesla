"use client";
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FsdSection from './components/FsdSection';
import VehicleCards from './components/VehicleCards';
import EnergySection from './components/EnergySection';
import Footer from './components/Footer';

// Swiper stillari asosiy faylda qolgani ma'qul
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function TeslaFullPage() {
  return (
    <div className="relative min-h-screen w-full bg-white text-black font-sans">
      <Navbar />
      <Hero />
      <FsdSection />
      <VehicleCards />
      <EnergySection />
      <Footer />

      <style jsx global>{`
        .s-pagination .swiper-pagination-bullet {
          width: 8px; height: 8px;
          background: #000 !important; opacity: 0.2;
          margin: 0 6px !important;
        }
        .s-pagination .swiper-pagination-bullet-active {
          opacity: 0.8 !important;
          transform: scale(1.2);
        }
      `}</style>
    </div>
  );
}