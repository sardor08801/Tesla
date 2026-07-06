import React from 'react';
import Link from 'next/link'; // Next.js Link komponenti joyida

const FsdSection = () => {
  return (
    <section className="bg-white py-12 px-4 md:px-20">
      <div className="max-w-[1200px] mx-auto bg-[#f4f4f4] rounded-3xl overflow-hidden flex flex-col md:flex-row items-center shadow-sm">
        
        {/* CHAP TOMON: MATNLAR VA TUGMALAR */}
        <div className="flex-1 p-10 md:p-14">
          <h2 className="text-[36px] leading-[1.1] font-bold text-[#171a20] mb-4">
            Full Self-Driving <br />
            <span className="text-[#171a20] font-medium text-[26px]">(Supervised)</span>
          </h2>
          <p className="text-[14px] text-[#393c41] mb-8">Makes every drive easier. Subscribe for $99/mo.</p>

          <div className="flex gap-10 mb-10">
            <div><h3 className="text-[26px] font-bold">7x</h3><p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">Fewer Collisions</p></div>
            <div><h3 className="text-[26px] font-bold">10.1B+</h3><p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">Miles Driven</p></div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {/* Demo drive sahifasiga yo'naltirish */}
            <Link 
              href="/schedule-demo" 
              className="bg-[#171a20] text-white px-8 py-2.5 rounded-md text-[13px] font-semibold hover:bg-[#393c41] transition-all text-center inline-block"
            >
              Schedule Demo
            </Link>
            
            {/* 🆕 TO'G'RILANDI: Learn More tugmasi endi siz ochgan /fsd sahifasiga kiradi */}
            <Link 
              href="/fsd" 
              className="bg-white text-[#171a20] px-8 py-2.5 rounded-md text-[13px] font-semibold border border-gray-300 hover:bg-gray-50 transition-all text-center inline-block"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* O'NG TOMON: VIDEO QISMI */}
        <div className="flex-1 h-[400px] md:h-[500px] relative">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
            <source src="/videos/Homepage-FSD-Card-Desktop.webm" type="video/webm" />
          </video>
          <div className="absolute bottom-4 w-full text-center px-4">
             <p className="text-white text-[12px] font-medium opacity-90">"I do my espresso while I'm driving."</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default FsdSection;