"use client"
import React from "react";
import img1 from "../../../../public/images/slider-image-1.jpeg";
import img2 from "../../../../public/images/slider-image-2.jpeg";
import img3 from "../../../../public/images/slider-image-3.jpeg";
import img4 from "../../../../public/images/grocery-banner.png";
import img5 from "../../../../public/images/grocery-banner-2.jpeg";
import Image from "next/image";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/bundle';
import { Autoplay } from "swiper/modules";




export default function MainSlider() {
  return (
    <div className="w-[80%] mx-auto my-4 flex ">
      <div className="w-3/4">
       <Swiper
      spaceBetween={0}
      slidesPerView={1}
      modules={[Autoplay]}
      autoplay={{delay : 1500}}
    >
      <SwiperSlide><Image alt="test" src={img1} className="h-[400px] object-cover w-full" /> </SwiperSlide>
      <SwiperSlide><Image alt="test" src={img4} className="h-[400px] object-cover w-full" /> </SwiperSlide>
      <SwiperSlide><Image alt="test" src={img5} className="h-[400px] object-cover w-full" /> </SwiperSlide>
      
      
    </Swiper>
       
      </div>
      <div className="w-1/4">
        <Image alt="test" src={img2} className="h-[200px] object-cover w-full" />
        <Image alt="test" src={img3} className="h-[200px] object-cover w-full" />
      </div>
    </div>
  );
}
