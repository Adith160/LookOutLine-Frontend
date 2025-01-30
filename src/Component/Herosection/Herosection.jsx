import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Pagination, Mousewheel } from 'swiper/modules';
import { motion } from 'framer-motion';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '../Herosection/Hersection.css';
import { slides } from '../../MockData/data';


const Herosection = () => {
  return (
     <div className="herosection h-screen w-full flex items-center justify-center">
      <Swiper
        direction="horizontal"
        spaceBetween={50}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        mousewheel={{ forceToAxis: true }}
        modules={[Navigation, Autoplay, Pagination, Mousewheel]}
        className="w-full h-full"
      >
        {slides.map((slides, index) => (
          <SwiperSlide key={index} className="flex items-center justify-center h-screen">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
              className="relative text-center"
            >
              <img src={slides.image} alt={`Slide ${index + 1}`} className="w-full h-[100vh] rounded-[20px]" />
              <div className="absolute inset-0 flex items-center justify-center bg-[#0000007d] rounded-[20px]">
                <h2 className="text-4xl font-bold text-white p-4 ">{slides.title}</h2>
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
   </div>
  )
}

export default Herosection