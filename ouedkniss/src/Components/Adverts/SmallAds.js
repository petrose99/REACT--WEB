import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";


export default function SmallAds() {
  return (
    <>
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
      
        modules={[Autoplay]}
        className="mySwiper"
      >
        <SwiperSlide><img src="https://picsum.photos/id/1/200/300" alt="" /></SwiperSlide>
        <SwiperSlide><img src="https://picsum.photos/id/10/200/300" alt="" /></SwiperSlide>
       
      </Swiper>
    </>
  )
}
