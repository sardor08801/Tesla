"use client";
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Modellarga mos rasmlar ma'lumotlar bazasi
const modelsData = {
  y: {
    name: "Model Y",
    desc: "Midsize SUV for families, road trips and extra cargo space",
    image: "https://digitalassets.tesla.com/discovery-tesla-com/image/upload/f_auto,q_auto/Selector-Model-Y-Desktop.png" 
  },
  m3: {
    name: "Model 3",
    desc: "Sports sedan for families, commuting and road trips",
    image: "https://images.prodia.rocks/uploads/2f4b36c1-dbc1-4232-9602-1f8dcefee0a0_removalai_preview.png" 
  },
  cyber: {
    name: "Cybertruck",
    desc: "More utility than a truck with more performance than a sports car",
    image: "https://digitalassets.tesla.com/discovery-tesla-com/image/upload/f_auto,q_auto/Selector-Cybertruck-Desktop.png" 
  }
};

type ModelKey = 'y' | 'm3' | 'cyber';

export default function ScheduleDemoPage() {
  const [activeModel, setActiveModel] = useState<ModelKey>('y');

  // Forma uchun kerakli sodda state'lar
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    learnEnergy: false
  });

  return (
    <div className="min-h-screen w-full bg-white font-sans text-[#171a20] antialiased select-none pb-20">
      
      {/* 1. GLOBAL NAVBAR */}
      <Navbar />

      {/* ASOSIY SAHIFA SAKLI (SCHEDULE A DRIVE) */}
      <section className="max-w-[1150px] mx-auto px-4 mt-6 text-center">
        <h1 className="text-[36px] font-semibold tracking-tight text-[#171a20] mb-12">
          Schedule a Drive
        </h1>

        {/* 2. TEPADAGI 3 TA USTUNLI DETALLAR */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1050px] mx-auto mb-16 text-center">
          <div className="flex flex-col items-center px-4">
            <div className="w-10 h-10 border border-zinc-300 rounded-md flex items-center justify-center bg-zinc-50/50 mb-3 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
              <svg className="w-5 h-5 text-zinc-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>
            </div>
            <h4 className="text-[13px] font-semibold text-[#171a20] mb-1">Experience Full Self-Driving (Supervised)¹</h4>
            <p className="text-[12px] text-[#5c5e62] max-w-[280px] leading-relaxed">Let your vehicle drive you almost anywhere under your active supervision.</p>
          </div>

          <div className="flex flex-col items-center px-4">
            <div className="w-10 h-10 border border-zinc-300 rounded-md flex items-center justify-center bg-zinc-50/50 mb-3 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
              <svg className="w-5 h-5 text-zinc-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>
            </div>
            <h4 className="text-[13px] font-semibold text-[#171a20] mb-1">Do It All Through the App</h4>
            <p className="text-[12px] text-[#5c5e62] max-w-[280px] leading-relaxed">Download the Tesla app to locate and unlock your vehicle.</p>
          </div>

          <div className="flex flex-col items-center px-4">
            <div className="w-10 h-10 border border-zinc-300 rounded-md flex items-center justify-center bg-zinc-50/50 mb-3 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
              <svg className="w-5 h-5 text-zinc-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="m13 2-2 10h9L9 22l2-10H2L13 2z"/></svg>
            </div>
            <h4 className="text-[13px] font-semibold text-[#171a20] mb-1">Easy Check-In</h4>
            <p className="text-[12px] text-[#5c5e62] max-w-[280px] leading-relaxed">Whether you do a self-serve drive or schedule one with a Tesla Advisor, you'll start your drive in minutes.</p>
          </div>
        </div>

        {/* 3. ASOSIY DINAMIK EKRAN (SELECT A MODEL BLOKI) */}
        <div className="text-left max-w-[1100px] mx-auto mt-20">
          <h2 className="text-[22px] font-semibold text-[#171a20] mb-6 pl-1">Select a Model</h2>
          
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            
            {/* CHAP PANEL: MODELLAR RO'YXATI */}
            <div className="w-full lg:w-[45%] space-y-3">
              
              {/* Model Y Card */}
              <div 
                onClick={() => setActiveModel('y')}
                className={`p-5 border rounded-sm cursor-pointer transition-all duration-200 text-left ${
                  activeModel === 'y' 
                    ? 'border-zinc-900 bg-zinc-50/40 shadow-[inset_0_0_0_1px_#171a20]' 
                    : 'border-zinc-200 hover:border-zinc-400 bg-white'
                }`}
              >
                <h3 className="text-[15px] font-semibold text-[#171a20]">{modelsData.y.name}</h3>
                <p className="text-[12px] text-[#5c5e62] mt-0.5">{modelsData.y.desc}</p>
              </div>

              {/* Model 3 Card */}
              <div 
                onClick={() => setActiveModel('m3')}
                className={`p-5 border rounded-sm cursor-pointer transition-all duration-200 text-left ${
                  activeModel === 'm3' 
                    ? 'border-zinc-900 bg-zinc-50/40 shadow-[inset_0_0_0_1px_#171a20]' 
                    : 'border-zinc-200 hover:border-zinc-400 bg-white'
                }`}
              >
                <h3 className="text-[15px] font-semibold text-[#171a20]">{modelsData.m3.name}</h3>
                <p className="text-[12px] text-[#5c5e62] mt-0.5">{modelsData.m3.desc}</p>
              </div>

              {/* Cybertruck Card */}
              <div 
                onClick={() => setActiveModel('cyber')}
                className={`p-5 border rounded-sm cursor-pointer transition-all duration-200 text-left ${
                  activeModel === 'cyber' 
                    ? 'border-zinc-900 bg-zinc-50/40 shadow-[inset_0_0_0_1px_#171a20]' 
                    : 'border-zinc-200 hover:border-zinc-400 bg-white'
                }`}
              >
                <h3 className="text-[15px] font-semibold text-[#171a20]">{modelsData.cyber.name}</h3>
                <p className="text-[12px] text-[#5c5e62] mt-0.5">{modelsData.cyber.desc}</p>
              </div>

              {/* Help Me Choose Section */}
              <div className="p-4 bg-zinc-100/60 border border-zinc-200/50 rounded-sm flex justify-between items-center cursor-pointer hover:bg-zinc-100 transition-colors">
                <span className="text-[13px] font-semibold text-zinc-800">Help Me Choose</span>
                <svg className="w-4 h-4 text-zinc-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              </div>
            </div>

            {/* O'NG PANEL: DINAMIK RASM BLOKI */}
            <div className="w-full lg:w-[55%] bg-[#f4f4f4]/40 border border-zinc-100 rounded-md p-4 flex items-center justify-center min-h-[300px] md:min-h-[360px] relative overflow-hidden">
              <img 
                src={modelsData[activeModel].image} 
                alt={modelsData[activeModel].name}
                className="w-full h-auto max-h-[320px] object-contain transition-all duration-500 ease-in-out transform scale-100 hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>

        {/* 4. SELECT LOCATION AND TIME (INPUT QISMI) */}
        <div className="text-left max-w-[1100px] mx-auto mt-20 border-t border-zinc-200 pt-10">
          <h2 className="text-[22px] font-semibold text-[#171a20] mb-2 pl-1">Select Location and Time</h2>
          <p className="text-[13px] text-[#5c5e62] mb-6 pl-1">Enter or edit your address as needed to find a demo drive location nearby and choose a time</p>
          
          <div className="max-w-[45%] relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-zinc-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </span>
            <input 
              type="text" 
              placeholder="Enter Address" 
              className="w-full pl-11 pr-4 py-3 bg-[#f4f4f4] text-[13px] font-medium text-zinc-900 rounded-sm focus:outline-none focus:ring-1 focus:ring-zinc-400 placeholder-zinc-500 transition-all border border-transparent"
            />
          </div>
        </div>

        {/* 5. 🆕 YANGI QISM: DRIVER'S DETAILS FORMASI (1ga1 SKRINSHOTDAGIDEK) */}
        <div className="text-left max-w-[1100px] mx-auto mt-20 border-t border-zinc-200 pt-10">
          <h2 className="text-[22px] font-semibold text-[#171a20] mb-8 pl-1">Driver's Details</h2>
          
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            
            {/* CHAP TOMON: INPUT FORMALARI */}
            <form className="w-full lg:w-[48%] space-y-5" onSubmit={(e) => e.preventDefault()}>
              
              {/* First & Last Name Input Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium text-[#5c5e62] pl-0.5">First Name</label>
                  <input 
                    type="text" 
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    className="w-full px-4 py-2.5 bg-[#f4f4f4] text-[13px] font-medium text-zinc-900 rounded-sm focus:outline-none focus:ring-1 focus:ring-zinc-400 border border-transparent"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium text-[#5c5e62] pl-0.5">Last Name</label>
                  <input 
                    type="text" 
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    className="w-full px-4 py-2.5 bg-[#f4f4f4] text-[13px] font-medium text-zinc-900 rounded-sm focus:outline-none focus:ring-1 focus:ring-zinc-400 border border-transparent"
                  />
                </div>
              </div>

              {/* Email Address Input */}
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-[#5c5e62] pl-0.5">Email Address</label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-2.5 bg-[#f4f4f4] text-[13px] font-medium text-zinc-900 rounded-sm focus:outline-none focus:ring-1 focus:ring-zinc-400 border border-transparent"
                />
              </div>

              {/* Phone Number Input (Skrinshotdagi Select+Input dizayni) */}
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-[#5c5e62] pl-0.5">Phone Number</label>
                <div className="flex gap-2 w-full bg-[#f4f4f4] rounded-sm px-3 items-center">
                  <div className="flex items-center gap-1 cursor-pointer py-2.5 pr-2 border-r border-zinc-300 text-[13px] font-medium text-zinc-800">
                    <span>US +1</span>
                    <svg className="w-3 h-3 text-zinc-500 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/></svg>
                  </div>
                  <input 
                    type="tel" 
                    placeholder="(201) 555-0123"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full py-2.5 bg-transparent text-[13px] font-medium text-zinc-900 focus:outline-none placeholder-zinc-400"
                  />
                </div>
              </div>

              {/* Checkbox (Learn about Energy Products) */}
              <div className="flex items-start gap-3 pt-2">
                <input 
                  type="checkbox" 
                  id="energy"
                  checked={formData.learnEnergy}
                  onChange={(e) => setFormData({...formData, learnEnergy: e.target.checked})}
                  className="w-5 h-5 rounded-sm border-zinc-300 text-zinc-900 accent-[#171a20] cursor-pointer mt-0.5"
                />
                <label htmlFor="energy" className="text-[13px] font-medium text-zinc-700 cursor-pointer select-none">
                  Learn about Energy Products
                </label>
              </div>

              {/* Shartlar matni */}
              <p className="text-[12px] text-[#5c5e62] leading-relaxed pt-2">
                By selecting "Submit" I agree to the <span className="underline cursor-pointer text-zinc-800 font-medium">terms and conditions</span> and allow Tesla to contact me.
              </p>

              {/* Submit Tugmasi (Tesla To'q ko'k rangida 1ga1) */}
              <button 
                type="submit"
                className="w-[240px] bg-[#3d69e1] hover:bg-[#2c52c2] text-white py-3 rounded-sm text-[13px] font-semibold tracking-wide transition-colors uppercase shadow-sm mt-4"
              >
                Submit
              </button>

            </form>

            {/* O'NG TOMON: SIZ BERGAN OQ MODEL Y RASMI */}
            <div className="w-full lg:w-[52%] flex items-center justify-center pt-6 lg:pt-12">
              <img 
                src="https://digitalassets.tesla.com/discovery-tesla-com/image/upload/f_auto,q_auto/Form-Model-Y-NV36-Desktop-Modify-Appointment.png" 
                alt="Tesla Model Y Form View" 
                className="w-full h-auto max-w-[540px] object-contain"
              />
            </div>

          </div>
        </div>

        {/* 6. SUB-FOOTNOTE ISOX (1ga1) */}
        <div className="text-left max-w-[1100px] mx-auto mt-16 pl-1">
          <p className="text-[11px] text-zinc-500 leading-relaxed">
            ¹Full Self-Driving (Supervised) requires the driver to remain attentive and does not make the vehicle autonomous.
          </p>
        </div>

      </section>

      {/* Chat suzuvchi tugmasi */}
      <div className="fixed bottom-5 right-5 z-50 bg-[#171a20] text-white p-3.5 rounded-full shadow-lg cursor-pointer hover:bg-zinc-800 transition-all">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
      </div>
<div>
    <Footer/>
</div>
    </div>
  );
}