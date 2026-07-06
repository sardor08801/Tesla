import React from 'react';

const EnergySection = () => {
  return (
    <>
      <section className="bg-white py-8 px-4 md:px-20">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative h-[550px] rounded-2xl overflow-hidden group">
            <img src="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Card-Solar-Panels-Desktop-v2.jpg" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Solar" />
            <div className="absolute top-12 w-full text-center text-white z-10 px-4">
              <h2 className="text-[32px] font-bold drop-shadow-lg">Solar Panels</h2>
              <p className="text-[14px] mt-1 underline underline-offset-4 cursor-pointer">Schedule a Virtual Consultation</p>
            </div>
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4 w-[90%] z-20">
              <button className="flex-1 py-2.5 bg-[#171a20]/80 backdrop-blur-md text-white font-semibold rounded-md text-[14px]">Order Now</button>
              <button className="flex-1 py-2.5 bg-white/80 backdrop-blur-md text-black font-semibold rounded-md text-[14px]">Learn More</button>
            </div>
          </div>
          <div className="relative h-[550px] rounded-2xl overflow-hidden group">
            <img src="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Card-Powerwall-Desktop.png" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Powerwall" />
            <div className="absolute top-12 w-full text-center text-[#171a20] z-10 px-4">
              <h2 className="text-[32px] font-bold">Powerwall</h2>
              <p className="text-[14px] mt-1">Backup Energy Storage</p>
            </div>
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4 w-[90%] z-20">
              <button className="flex-1 py-2.5 bg-[#171a20]/80 backdrop-blur-md text-white font-semibold rounded-md text-[14px]">Order Now</button>
              <button className="flex-1 py-2.5 bg-white/80 backdrop-blur-md text-black font-semibold rounded-md text-[14px]">Learn More</button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 px-4 md:px-20">
        <div className="max-w-[1200px] mx-auto border-b border-gray-100 pb-20 flex flex-col lg:flex-row items-center gap-12">
          <div className="w-full lg:w-3/5 h-[450px] rounded-2xl overflow-hidden relative border border-gray-100 bg-[#e5e3df]">
            <div className="absolute top-[45%] left-[40%] w-3 h-3 bg-red-600 rounded-full shadow-[0_0_12px_red] animate-pulse"></div>
            <button className="absolute bottom-6 left-6 bg-white px-5 py-2 rounded-full shadow-lg text-[13px] font-bold">Find Me</button>
          </div>
          <div className="w-full lg:w-2/5 text-center lg:text-left">
            <h2 className="text-[32px] font-bold text-[#171a20]">Find Your Charge</h2>
            <p className="text-[15px] text-[#393c41] mt-4">View the network of Tesla Superchargers available near you.</p>
            <div className="flex justify-center lg:justify-start gap-12 my-8">
              <div><h3 className="text-[28px] font-bold">37,008 ⚡</h3><p className="text-[11px] font-bold uppercase text-gray-500">Superchargers</p></div>
              <div><h3 className="text-[28px] font-bold">6,564 🔌</h3><p className="text-[11px] font-bold uppercase text-gray-500">Destination</p></div>
            </div>
            <button className="bg-[#171a20] text-white px-10 py-2.5 rounded-md text-[14px] font-semibold">View Network</button>
          </div>
        </div>
      </section>
    </>
  );
};

export default EnergySection;