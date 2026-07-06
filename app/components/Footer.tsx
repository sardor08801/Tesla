import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white py-8 px-6 w-full mt-auto border-t border-zinc-100">
      <div className="max-w-[1200px] mx-auto flex flex-col items-center">
        {/* Navigatsiya havolalari */}
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-[12px] font-semibold text-gray-500">
          {['Tesla © 2026', 'Privacy & Legal', 'Vehicle Recalls', 'Contact', 'News', 'Locations'].map(link => (
            <a key={link} href="#" className="hover:text-black transition-colors">{link}</a>
          ))}
        </nav>
        
        {/* Izoh matni */}
        <p className="mt-6 text-[11px] text-gray-400 text-center max-w-[800px] leading-relaxed">
          Certain features, such as Full Self-Driving (Supervised), require a subscription. Charging speeds may vary.
        </p>
      </div>
    </footer>
  );
};

export default Footer;