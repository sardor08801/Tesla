import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import Link from 'next/link';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const slides = [
  {
    title: "Model 3",
    subtitle: "Experience the Future",
    img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Model-3-Desktop-LHD-v2.jpg",
    orderPath: "/Order",
    learnPath: "/Learn" // Yangi qo'shildi
  },
  {
    title: "Model Y",
    subtitle: "0% APR Available",
    img: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Promo-Meet-Model-Y-Desktop.jpg",
    orderPath: "/Order",
    learnPath: "/Learn" // Yangi qo'shildi
  }
];

const Hero = () => {
  return (
    <div className="relative w-full h-[85vh] mt-[60px]">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation={{ nextEl: '.s-next', prevEl: '.s-prev' }}
        pagination={{ clickable: true, el: '.s-pagination' }}
        autoplay={{ delay: 5000 }}
        loop={true}
        className="h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index} className="relative">
            {/* Sarlavha va Subtitr */}
            <div className="absolute top-[12%] left-1/2 -translate-x-1/2 text-center z-20 w-full">
              <h2 className="text-4xl md:text-5xl font-semibold mb-2 text-black tracking-tight">{slide.title}</h2>
              <p className="text-lg font-medium border-b-2 border-black inline-block text-black cursor-pointer hover:opacity-70 transition-all">
                {slide.subtitle}
              </p>
            </div>

            {/* Tugmalar bo'limi */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col sm:flex-row gap-4 z-20 w-full max-w-[580px] px-6">
              <Link 
                href={slide.orderPath}
                className="flex-1 py-2.5 bg-[#3e6ae1] text-white font-semibold rounded-md text-[14px] shadow-sm hover:bg-[#3457b1] transition-all text-center flex items-center justify-center"
              >
                Order Now
              </Link>
              
              {/* Learn More tugmasi Link komponentiga o'rnatildi */}
              <Link 
                href={slide.learnPath}
                className="flex-1 py-2.5 bg-white/80 backdrop-blur-sm text-black font-semibold rounded-md text-[14px] border border-gray-200 hover:bg-white transition-all text-center flex items-center justify-center"
              >
                Learn More
              </Link>
            </div>

            {/* Asosiy rasm */}
            <img src={slide.img} className="w-full h-full object-cover" alt={slide.title} />
          </SwiperSlide>
        ))}

        {/* Navigatsiya elementlari */}
        <button className="s-prev absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/50 p-2 rounded-full backdrop-blur-sm transition-all hidden md:block">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <button className="s-next absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/50 p-2 rounded-full backdrop-blur-sm transition-all hidden md:block">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
        </button>
        <div className="s-pagination absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2"></div>
      </Swiper>
    </div>
  );
};

export default Hero;