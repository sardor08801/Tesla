"use client";
import React from 'react';
import Link from 'next/link';

const LearnPage = () => {
  // Tesla konfiguratoridan olingan rasm manzili
  const carImageUrl = "https://static-assets.tesla.com/configurator/compositor?context=design_studio_2&options=$MT369,$PN01,$W38A,$IPB2&view=STUD_FRONT34&model=m3&size=1920&bkba_opt=2&crop=0,0,0,0&overlay=0&";

  return (
    <div className="min-h-screen bg-white font-sans text-[#171a20]">
      {/* Yuqori Navigatsiya */}
      <nav className="fixed top-0 w-full flex justify-between items-center px-8 py-4 z-50 bg-white/80 backdrop-blur-md">
        <Link href="/" className="text-[20px] font-bold tracking-[6px] ml-4">TESLA</Link>
        <div className="flex gap-6 text-[14px] font-medium italic">
          <span className="cursor-default">Model 3</span>
        </div>
        <Link href="/" className="text-[13px] border-b border-black pb-0.5 hover:opacity-60 transition">
          Exit
        </Link>
      </nav>

      <main className="pt-20">
        <div className="max-w-[1440px] mx-auto px-4 md:px-12 flex flex-col items-center">
          
          {/* Sarlavha Qismi */}
          <div className="text-center mt-12 animate-fade-in">
            <h1 className="text-[40px] font-semibold tracking-tight">Model 3</h1>
          </div>

          {/* Asosiy Mashina Rasmi */}
          <div className="w-full max-w-[1100px] mt-4">
            <img 
              src={carImageUrl} 
              alt="Tesla Model 3" 
              className="w-full h-auto object-contain select-none shadow-sm"
            />
          </div>

          {/* Texnik ko'rsatkichlar (Specs) */}
          <div className="flex justify-center gap-12 md:gap-24 mt-10 text-center">
            <div>
              <p className="text-[24px] font-semibold italic">363<span className="text-[14px] ml-1">mi</span></p>
              <p className="text-[12px] text-gray-500 uppercase mt-1">Range (EPA est.)</p>
            </div>
            <div>
              <p className="text-[24px] font-semibold italic">125<span className="text-[14px] ml-1">mph</span></p>
              <p className="text-[12px] text-gray-500 uppercase mt-1">Top Speed</p>
            </div>
            <div>
              <p className="text-[24px] font-semibold italic">4.9<span className="text-[14px] ml-1">sec</span></p>
              <p className="text-[12px] text-gray-500 uppercase mt-1">0-60 mph</p>
            </div>
          </div>

          {/* Pastki Harakat Tugmasi */}
          <div className="mt-16 mb-20 w-full max-w-[300px]">
            <Link 
              href="/Order" 
              className="block w-full py-3 bg-[#3e6ae1] text-white text-center rounded-md font-medium text-[14px] hover:bg-[#3457b1] transition-all shadow-lg"
            >
              Order Now
            </Link>
            <p className="text-center text-[12px] text-gray-400 mt-4">
              Experience the dual motor all-wheel drive.
            </p>
          </div>

        </div>
      </main>
    </div>
  );
};

export default LearnPage;