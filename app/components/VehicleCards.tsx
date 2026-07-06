import React from 'react';

const vehicles = [
  { 
    name: "Model 3", 
    img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Card-Model-3-Desktop-US_PR_MX.jpg", 
    price: "Lease From $299/mo", 
    type: "Sport Sedan",
    // Model 3 uchun maxsus dizayn studiyasi havolasi
    orderUrl: "https://static-assets.tesla.com/configurator/compositor?context=design_studio_2&options=$MT369,$PN01,$W38A,$IPB2&view=STUD_FRONT34&model=m3&size=1920&bkba_opt=2&crop=0,0,0,0&overlay=0&"
  },
  { 
    name: "Model Y", 
    img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Vehicle-Card-Model-Y-Desktop-US-Snow.jpg", 
    price: "Lease From $459/mo", 
    type: "Midsize SUV",
    // Model Y uchun configurator havolasi (namuna sifatida)
    orderUrl: "https://www.tesla.com/modely/design#overview"
  }
];

const VehicleCards = () => {
  return (
    <section className="bg-white py-8 px-4 md:px-20">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row gap-6">
        {vehicles.map((car) => (
          <div key={car.name} className="relative flex-1 group overflow-hidden rounded-2xl h-[550px]">
            <img src={car.img} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={car.name} />
            
            <div className="absolute top-10 left-10 text-white z-10">
              <p className="text-[14px] font-semibold mb-1 drop-shadow-md">{car.type}</p>
              <h2 className="text-[32px] font-bold drop-shadow-md">{car.name}</h2>
              <a href="#" className="text-[14px] border-b border-white hover:border-b-2 transition-all">{car.price}</a>
            </div>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4 w-[90%] z-20">
              {/* Order Now tugmasi havola sifatida */}
              <a 
                href={car.orderUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1 py-2.5 bg-[#3e6ae1] text-white font-semibold rounded-md text-[14px] text-center hover:bg-[#3457b1] transition-colors"
              >
                Order Now
              </a>
              
              <button className="flex-1 py-2.5 bg-white text-black font-semibold rounded-md text-[14px] hover:bg-gray-100 transition-colors">
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default VehicleCards;