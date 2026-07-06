"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function FsdPage() {
  // Texnik imkoniyatlar bo'limi uchun tab holati
  const [activeTab, setActiveTab] = useState<'city' | 'lane' | 'park'>('city');

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-[#171a20] antialiased select-none">
      {/* GLOBAL NAVBAR */}
      <Navbar />

      {/* 1. HERO SECTION: KATTA VIDEO FON */}
      <section className="relative h-screen w-full flex flex-col justify-between items-center text-center pt-[140px] pb-[60px] bg-black overflow-hidden">
        {/* Orqa fondagi video (Tesla FSD rasmiy videosi o'rniga webm) */}
        <div className="absolute inset-0 w-full h-full opacity-80">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover">
            <source src="https://digitalassets.tesla.com/tesla-contents/video/upload/f_auto,q_auto/Homepage-FSD-Card-Desktop.webm" type="video/webm" />
          </video>
          {/* Videoni qoraytirish qatlamasi (matnlar oson o'qilishi uchun) */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />
        </div>

        {/* Hero Sarlavha */}
        <div className="relative z-10 text-white animate-fade-in px-4">
          <h1 className="text-[40px] md:text-[48px] font-semibold tracking-tight leading-tight">
            Full Self-Driving (Supervised)
          </h1>
          <p className="text-[14px] md:text-[15px] mt-3 opacity-90 font-medium tracking-wide">
            Your vehicle will be able to drive itself almost anywhere with minimal driver intervention
          </p>
        </div>

        {/* Hero Pastki Tugmalar */}
        <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full max-w-[550px] px-6">
          <Link 
            href="/schedule-demo"
            className="flex-1 bg-white/90 backdrop-blur-md text-[#171a20] py-3 rounded-sm text-[13px] font-semibold hover:bg-white transition-colors text-center shadow-md uppercase tracking-wider"
          >
            Schedule a Drive
          </Link>
          <a 
            href="#pricing"
            className="flex-1 bg-black/40 backdrop-blur-md text-white py-3 rounded-sm text-[13px] font-semibold hover:bg-white hover:text-[#171a20] border border-white/80 transition-all text-center uppercase tracking-wider"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* 2. STATISTIKA BLOKI (3 TA MUKAMMAL USTUN) */}
      <section className="bg-white py-24 px-6 border-b border-zinc-100">
        <div className="max-w-[1050px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="space-y-2">
            <h2 className="text-[44px] font-semibold tracking-tight text-[#171a20]">7x <span className="text-[28px] font-medium text-zinc-500">Safer</span></h2>
            <h4 className="text-[14px] font-semibold text-zinc-800">Fewer Collisions</h4>
            <p className="text-[12px] text-[#5c5e62] max-w-[280px] mx-auto leading-relaxed">Tesla with FSD capability has statistically proven to reduce accident probability compared to regular driving.</p>
          </div>

          <div className="space-y-2">
            <h2 className="text-[44px] font-semibold tracking-tight text-[#171a20]">10.1B+</h2>
            <h4 className="text-[14px] font-semibold text-zinc-800">Autopilot Miles</h4>
            <p className="text-[12px] text-[#5c5e62] max-w-[280px] mx-auto leading-relaxed">Real-world data collected from billions of miles helps train our deep neural networks continuously.</p>
          </div>

          <div className="space-y-2">
            <h2 className="text-[44px] font-semibold tracking-tight text-[#171a20]">$99<span className="text-[20px] font-medium text-zinc-500">/mo</span></h2>
            <h4 className="text-[14px] font-semibold text-zinc-800">Affordable Luxury</h4>
            <p className="text-[12px] text-[#5c5e62] max-w-[280px] mx-auto leading-relaxed">Upgrade your driving experience dynamically. Cancel or renew your subscription anytime via the Tesla App.</p>
          </div>
        </div>
      </section>

      {/* 3. INTERAKTIV FEATURES TAB (XUSUSIYATLARNI TANLASH) */}
      <section className="bg-[#f4f4f4]/60 py-24 px-6">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-[28px] font-semibold text-center text-[#171a20] mb-12 tracking-tight">Capabilities & Features</h2>
          
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            {/* Chap tomondagi Tab Linklari */}
            <div className="w-full lg:w-[35%] space-y-4">
              <div 
                onClick={() => setActiveTab('city')}
                className={`p-5 border rounded-sm cursor-pointer transition-all duration-200 text-left ${activeTab === 'city' ? 'border-zinc-900 bg-white shadow-sm' : 'border-transparent hover:bg-zinc-200/50'}`}
              >
                <h3 className="text-[15px] font-semibold text-[#171a20]">Autosteer on City Streets</h3>
                <p className="text-[12px] text-[#5c5e62] mt-1 leading-relaxed">Navigates complex urban environments, stop signs, traffic lights, and roundabouts completely automatically.</p>
              </div>

              <div 
                onClick={() => setActiveTab('lane')}
                className={`p-5 border rounded-sm cursor-pointer transition-all duration-200 text-left ${activeTab === 'lane' ? 'border-zinc-900 bg-white shadow-sm' : 'border-transparent hover:bg-zinc-200/50'}`}
              >
                <h3 className="text-[15px] font-semibold text-[#171a20]">Automatic Lane Changes</h3>
                <p className="text-[12px] text-[#5c5e62] mt-1 leading-relaxed">Optimizes your route on highways by safely overtaking slower vehicles and transitioning between interchanges.</p>
              </div>

              <div 
                onClick={() => setActiveTab('park')}
                className={`p-5 border rounded-sm cursor-pointer transition-all duration-200 text-left ${activeTab === 'park' ? 'border-zinc-900 bg-white shadow-sm' : 'border-transparent hover:bg-zinc-200/50'}`}
              >
                <h3 className="text-[15px] font-semibold text-[#171a20]">Autopark & Summon</h3>
                <p className="text-[12px] text-[#5c5e62] mt-1 leading-relaxed">Parallel and perpendicular park with a single tap. Call your car to walk towards you in a parking lot.</p>
              </div>
            </div>

            {/* O'ng tomondagi dinamik o'zgaruvchi vizual element */}
            <div className="w-full lg:w-[65%] bg-black rounded-xl h-[380px] md:h-[430px] relative overflow-hidden flex items-center justify-center shadow-lg">
              {activeTab === 'city' && (
                <img src="https://digitalassets.tesla.com/discovery-tesla-com/image/upload/f_auto,q_auto/Tesla-Vision-Hero-Desktop.jpg" alt="City Streets" className="w-full h-full object-cover animate-fade-in" />
              )}
              {activeTab === 'lane' && (
                <img src="https://digitalassets.tesla.com/tesla-contents/image/upload/h_1800,w_2880,c_fit/Model-3-FSD-Hero-Desktop" alt="Lane Changes" className="w-full h-full object-cover animate-fade-in" />
              )}
              {activeTab === 'park' && (
                <img src="https://digitalassets.tesla.com/discovery-tesla-com/image/upload/f_auto,q_auto/Autopark_Hero_Desktop.jpg" alt="Autopark" className="w-full h-full object-cover animate-fade-in" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-6 text-white text-[13px] font-medium tracking-wide">
                Tesla Vision relies entirely on neural networks and high-definition cameras.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRICING SECTION: OBUNA VA SOTIB OLISH BLOKI */}
      <section id="pricing" className="py-24 px-6 bg-white max-w-[1100px] mx-auto w-full">
        <h2 className="text-[28px] font-semibold text-center text-[#171a20] mb-3 tracking-tight">Choose How to Experience FSD</h2>
        <p className="text-[14px] text-[#5c5e62] text-center mb-16">Select a subscription or full package to activate advanced intelligence.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[900px] mx-auto">
          {/* Kartochka 1: Oylik Obuna */}
          <div className="border border-zinc-200 rounded-sm p-8 flex flex-col justify-between hover:border-zinc-400 transition-all shadow-[0_1px_3px_rgba(0,0,0,0.03)] bg-zinc-50/20">
            <div>
              <h3 className="text-[20px] font-semibold text-[#171a20]">Monthly Subscription</h3>
              <p className="text-[13px] text-[#5c5e62] mt-1">Flexible access, cancel anytime</p>
              <div className="my-6">
                <span className="text-[38px] font-bold text-[#171a20]">$99</span>
                <span className="text-[14px] text-zinc-500 font-medium"> / month</span>
              </div>
              <ul className="text-[13px] text-zinc-700 space-y-3 pt-4 border-t border-zinc-100">
                <li className="flex items-center gap-2">✓ All advanced FSD feature updates</li>
                <li className="flex items-center gap-2">✓ Tesla Vision Neural Net access</li>
                <li className="flex items-center gap-2">✓ No long-term contract requirement</li>
              </ul>
            </div>
            <button className="w-full bg-[#171a20] hover:bg-[#393c41] text-white py-3 rounded-sm text-[13px] font-semibold transition-colors uppercase tracking-wider mt-10">
              Subscribe in App
            </button>
          </div>

          {/* Kartochka 2: To'liq Paket */}
          <div className="border border-zinc-900 rounded-sm p-8 flex flex-col justify-between shadow-[inset_0_0_0_1px_#171a20] bg-white relative">
            <span className="absolute -top-3 left-6 bg-[#171a20] text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm">Lifetime Upgrade</span>
            <div>
              <h3 className="text-[20px] font-semibold text-[#171a20]">Full Capability Purchase</h3>
              <p className="text-[13px] text-[#5c5e62] mt-1">Stays with the vehicle permanently</p>
              <div className="my-6">
                <span className="text-[38px] font-bold text-[#171a20]">$8,000</span>
                <span className="text-[14px] text-zinc-500 font-medium"> one-time</span>
              </div>
              <ul className="text-[13px] text-zinc-700 space-y-3 pt-4 border-t border-zinc-100">
                <li className="flex items-center gap-2">✓ Permanent FSD features on this car</li>
                <li className="flex items-center gap-2">✓ Increases vehicle trade-in residual value</li>
                <li className="flex items-center gap-2">✓ Future autonomous system capability</li>
              </ul>
            </div>
            <button className="w-full bg-[#3d69e1] hover:bg-[#2c52c2] text-white py-3 rounded-sm text-[13px] font-semibold transition-colors uppercase tracking-wider mt-10 shadow-sm">
              Purchase Full Package
            </button>
          </div>
        </div>
      </section>

      {/* GLOBAL FOOTER */}
      <Footer />
    </div>
  );
}