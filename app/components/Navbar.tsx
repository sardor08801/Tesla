"use client";
import Link from 'next/link';
import React, { useState } from 'react';

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  // 1. Vehicles ma'lumotlari
  const vehicleData = [
    { name: "Model S", img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Vehicles-Model-S-New-NA-TW-KR.png" },
    { name: "Model 3", img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Vehicles-Model-3-Performance-LHD.png" },
    { name: "Model Y", img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Vehicles-Model-Y-2-v3.jpg" },
    { name: "Model X", img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Vehicles-Model-X-New.png" },
    { name: "Cybertruck", img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Vehicles-Cybertruck-1x.png" },
    { name: "Inventory", img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Vehicles-Inventory-v3.png" },
    { name: "Full Self-Driving", img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Vehicles-FSD.jpg" },
  ];  

  // 2. Energy ma'lumotlari
  const energyData = [
    { name: "Solar Panels", img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Energy-Solar-Panels.png" },
    { name: "Solar Roof", img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Energy-Solar-Roof.png" },
    { name: "Powerwall", img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Energy-Powerwall-US.png" },
    { name: "Megapack", img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Energy-Megapack.png" },
  ];

  // 3. Charging ma'lumotlari
  const chargingData = [
    { name: "Charging", img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Charging-Charging.png" },
    { name: "Home Charging", img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Charging-Home-Charging.png" },
    { name: "Supercharging", img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Charging-Supercharging-NA.png" },
    { name: "Wall Connector for Business", img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Charging-Charging-for-Business.png" },
    { name: "Supercharger for Business", img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Charging-Supercharger-For-Business.png" },
    { name: "Semi Charging for Business", img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Charging-Semi-Charging-For-Business.jpg" },
  ];

  // 4. Shop ma'lumotlari
  const shopData = [
    { name: "Charging", img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Shop-Charging.png" },
    { name: "Vehicle Accessories", img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Shop-Vehicle-Accessories.png" },
    { name: "Apparel", img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Shop-Apparel.png" },
    { name: "Lifestyle", img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Shop-Lifestyle.png" },
  ];

  const discoverData = {
    Resources: ['Demo Drive', 'Insurance', 'Current Offers', 'Learn', 'Video Guides', 'Customer Stories', 'Events', 'Safety'],
    LocationServices: ['Find Us', 'Find a Collision Center', 'Find a Certified Installer'],
    Company: ['About', 'Careers', 'Investor Relations']
  };

  const sideLinks = {
    vehicles: ['Current Offers', 'Demo Drive', 'Trade-In', 'Vehicle Safety Report', 'Pre-Owned', 'Trip Planner', 'Features', 'Help Me Choose', 'Compare', 'Safety', 'Fleet', 'Semi', 'Roadster', 'Robotaxi'],
    energy: ['Schedule a Consultation', 'Why Solar', 'Incentives', 'Support', 'Partner with Tesla', 'Commercial', 'Utilities'],
    charging: ['Help Me Charge', 'Charging Calculator', 'Charging With NACS', 'Supercharger Voting', 'Host a Supercharger']
  };

  return (
    <div className="fixed top-0 left-0 w-full z-[100]" onMouseLeave={() => setActiveMenu(null)}>
      {/* NAVBAR */}
      <nav className={`relative flex items-center justify-between px-10 py-1 transition-colors duration-300 ${activeMenu ? 'bg-white' : 'bg-white/90 backdrop-blur-md'} border-b border-gray-100 z-[110]`}>
        
        {/* LOGOTIP QISMI (TO'G'RILANDI) */}
        <div className="flex-1">
          <Link href="/">
            <img 
              src="https://i.pinimg.com/736x/71/a7/cf/71a7cf5f9c167a4270a90a70f6d15792.jpg" 
              alt="Logo" 
              className="h-14 mix-blend-multiply cursor-pointer" 
            />
          </Link>
        </div>

        <div className="hidden lg:flex flex-[2] justify-center gap-1 font-semibold text-[14px]">
          {['Vehicles', 'Energy', 'Charging', 'Discover', 'Shop'].map((item) => (
            <a key={item} href="#" onMouseEnter={() => setActiveMenu(item.toLowerCase())} className="px-3 py-1.5 hover:bg-black/5 rounded">
              {item}
            </a>
          ))}
        </div>

        <div className="flex-1 flex justify-end gap-2">
          <button className="p-2 hover:bg-black/5 rounded-full">🌐</button>
          <button className="p-2 hover:bg-black/5 rounded-full">👤</button>
          <button className="p-2 hover:bg-black/5 rounded-full">🛒</button>
        </div>
      </nav>

      {/* MEGA MENU */}
      <div className={`absolute top-0 left-0 w-full bg-white transition-all duration-500 shadow-xl border-b border-gray-200 ${activeMenu ? 'max-h-[650px] pt-[80px] pb-12 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}>
        <div className="max-w-[1100px] mx-auto px-12">
          
          {activeMenu === 'discover' ? (
            /* Discover Layout */
            <div className="flex justify-between py-10">
              {Object.entries(discoverData).map(([title, items]) => (
                <div key={title} className="flex flex-col gap-4 flex-1">
                  <h4 className="text-gray-400 text-[14px] font-medium border-b border-gray-100 pb-2 w-[80%]">{title.replace(/([A-Z])/g, ' $1')}</h4>
                  <div className="flex flex-col gap-3">
                    {items.map(item => <a key={item} href="#" className="text-[14px] font-bold text-gray-800 hover:opacity-60">{item}</a>)}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Grid Layout (Vehicles, Energy, Charging, Shop) */
            <div className={`flex items-start ${activeMenu === 'shop' ? 'justify-center' : ''}`}>
              <div className={`grid gap-x-6 gap-y-10 flex-[3] ${activeMenu === 'shop' ? 'grid-cols-4' : 'grid-cols-3 xl:grid-cols-4'}`}>
                {(activeMenu === 'vehicles' ? vehicleData : activeMenu === 'energy' ? energyData : activeMenu === 'charging' ? chargingData : activeMenu === 'shop' ? shopData : []).map((item) => (
                  <div key={item.name} className="flex flex-col items-center text-center cursor-pointer group">
                    <div className="h-[120px] w-full flex items-center justify-center">
                      <img src={item.img} alt={item.name} className="h-full object-contain transition-transform group-hover:scale-105" />
                    </div>
                    <h3 className="mt-4 text-[16px] font-bold text-gray-800">{item.name}</h3>
                    {activeMenu !== 'shop' && (
                      <div className="flex gap-4 mt-1.5 text-[12px] text-gray-600 font-medium">
                        <span className="underline hover:text-black">Learn</span>
                        {item.name.includes('Home') ? <span className="underline hover:text-black">Shop</span> : item.name === 'Supercharging' ? <span className="underline hover:text-black">Find</span> : <span className="underline hover:text-black">Order</span>}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Side Links */}
              {activeMenu && activeMenu !== 'shop' && sideLinks[activeMenu as keyof typeof sideLinks] && (
                <div className="flex flex-col gap-2.5 border-l border-gray-200 pl-12 ml-10 flex-1 min-w-[220px]">
                  {sideLinks[activeMenu as keyof typeof sideLinks].map(link => (
                    <a key={link} href="#" className="text-[14px] font-bold text-gray-700 hover:text-black">{link}</a>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;  