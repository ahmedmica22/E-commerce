"use client";
import React from "react";
import "swiper/css/bundle";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import { CategoryType } from "@/Types/Category.Type";

export default function CategorySwiper({ data } : {data : CategoryType[]}) {
  

  return (
    <>
      <h1 className="text-slate-600 font-semibold my-2">shop popular </h1>
      <div className="w-[80%] mx-auto ">
        <Swiper
          spaceBetween={0}
          slidesPerView={7}
          modules={[Autoplay]}
          autoplay={{ delay: 1500 }}
        >
          {data.map((category: CategoryType) => (
            <SwiperSlide key={category._id}>
              <Image
              width={500}
              height={500}
                alt="test"
                src={category.image}
                className="w-full  h-[150px] object-cover"
              />
              <p className="text-center font-bold">{category.name}</p>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}
