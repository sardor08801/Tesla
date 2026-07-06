"use client";
import React, { useState } from 'react';
import Link from 'next/link';

export default function OrderPage() {
  const [selectedTrim, setSelectedTrim] = useState('premium');

  return (
    // `h-screen` va `overflow-hidden` butunlay olib tashlandi, endi touchpad bilan bemalol suriladi
    <div className="min-h-screen w-full bg-white flex flex-col font-sans select-none antialiased">
      
      {/* 1. TEPAROQDAGI FIXED HEADER */}
      <header className="flex justify-between items-center px-6 md:px-12 py-4 fixed w-full top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100/50">
        <Link href="/" className="text-xl font-semibold tracking-[0.3em] text-black">
          TESLA
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-sm font-semibold bg-gray-100/80 hover:bg-gray-200/80 px-3 py-1.5 rounded-md cursor-pointer transition-all">
            US
          </span>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-1 flex flex-col lg:flex-row pt-16">
        
        {/* 2. CHAP TOMON: AVTOMOBIL TASVIRI */}
        {/* `lg:sticky lg:top-16 lg:h-[calc(100vh-64px)]` yordamida kompyuterda mashina ekranda doim qotib turadi */}
        <div className="w-full lg:w-[68%] h-[50vh] lg:h-[calc(100vh-64px)] lg:sticky lg:top-16 flex items-center justify-center bg-[#f4f4f4]/30 p-4 overflow-hidden">
          <img 
            src="https://static-assets.tesla.com/configurator/compositor?context=design_studio_2&options=$MT369,$PN01,$W38A,$IPB2&view=STUD_FRONT34&model=m3&size=1920&bkba_opt=2&crop=0,0,0,0&overlay=0&" 
            alt="Model 3 Design Studio"
            className="w-full h-full max-w-[85%] max-h-[85%] object-contain transition-all duration-500"
          />
        </div>

        {/* 3. O'NG TOMON: KONFIGURATSIYA PANEL */}
        {/* Bu qismdan ichki scroll olib tashlandi. Endi touchpad bilan surilganda butun sahifa silliq pastga yuradi */}
        <div className="w-full lg:w-[32%] px-6 md:px-10 py-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-gray-100 bg-white">
          
          <div>
            <div className="text-center mt-4 mb-8">
              <h1 className="text-4xl font-semibold tracking-tight text-gray-900 mb-6">Model 3</h1>
              
              {/* Texnik ko'rsatkichlar */}
              <div className="grid grid-cols-3 gap-2 text-center my-6">
                <div>
                  <p className="text-xl md:text-2xl font-medium text-gray-950">363<span className="text-sm font-normal">mi</span></p>
                  <p className="text-[10px] text-gray-500 font-medium tracking-wide mt-1">Range (EPA est.)</p>
                </div>
                <div>
                  <p className="text-xl md:text-2xl font-medium text-gray-950">125<span className="text-sm font-normal">mph</span></p>
                  <p className="text-[10px] text-gray-500 font-medium tracking-wide mt-1">Top Speed</p>
                </div>
                <div>
                  <p className="text-xl md:text-2xl font-medium text-gray-950">4.9<span className="text-sm font-normal">sec</span></p>
                  <p className="text-[10px] text-gray-500 font-medium tracking-wide mt-1">0-60 mph</p>
                </div>
              </div>
            </div>

            {/* To'lov turi */}
            <div className="flex justify-around border-b border-gray-200 mb-6 text-sm">
              <button className="pb-3 text-gray-400 font-medium hover:text-black transition-colors">Cash</button>
              <button className="pb-3 text-black font-semibold border-b-2 border-black transition-all">Lease</button>
              <button className="pb-3 text-gray-400 font-medium hover:text-black transition-colors">Finance</button>
            </div>

            {/* Versiyalar (Trims) */}
            <div className="space-y-3">
              <div 
                onClick={() => setSelectedTrim('rwd')}
                className={`p-4 border rounded-md flex justify-between items-center cursor-pointer transition-all ${
                  selectedTrim === 'rwd' 
                    ? 'border-[#3e6ae1] border-2 bg-gray-50/50 shadow-sm' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <span className="text-sm font-medium text-gray-800">Rear-Wheel Drive</span>
                <span className="text-sm font-semibold text-gray-900">$299 /mo</span>
              </div>

              <div 
                onClick={() => setSelectedTrim('premium')}
                className={`p-4 border rounded-md flex justify-between items-center cursor-pointer transition-all ${
                  selectedTrim === 'premium' 
                    ? 'border-[#3e6ae1] border-2 bg-gray-50/50 shadow-sm' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <div className="flex flex-col text-left">
                  <span className="text-sm font-bold text-gray-900">Long Range</span>
                  <span className="text-xs text-gray-500 font-normal">Dual Motor All-Wheel Drive</span>
                </div>
                <span className="text-sm font-bold text-gray-900">$349 /mo</span>
              </div>
            </div>
          </div>

          {/* Pastki qismdagi Order tugmasi bloki */}
          {/* `mt-16 lg:mt-32` berildi, shunda touchpad bilan pastga bilganda tugma chiroyli ochiladi */}
          <div className="mt-16 lg:mt-32 pt-4 border-t border-gray-100 bg-white">
            <div className="flex justify-between items-center mb-3 px-1">
              <span className="text-lg font-semibold text-gray-950">
                {selectedTrim === 'rwd' ? '$299' : '$349'} /mo
              </span>
              <span className="text-xs text-gray-500 underline cursor-pointer font-medium hover:text-black transition-colors">
                Est. Lease
              </span>
            </div>
            <button className="w-full py-3 bg-[#3e6ae1] text-white text-sm font-semibold rounded-md hover:bg-[#3457b1] active:scale-[0.99] transition-all shadow-sm">
              Order Now
            </button>
          </div>

        </div>
      </main>
    </div>
  );
}