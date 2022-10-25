import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { useState, useEffect } from 'react';
// Import Swiper styles
import "swiper/css";
import "swiper/css/scrollbar";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Keyboard, Scrollbar, Navigation, Pagination } from "swiper";
import Product from './Product';
import axios from 'axios';

export default function Sponsored() {

    const [spons, setSpons] = useState([])
    const basUrl = "https://localhost/3500/products"
    useEffect(() => {
        axios.get(basUrl)
            .then(res => {
                console.table(res.data)
                setSpons(res.data)
                //setSpons(res.data)
            })
    }, [])


    return (
        <>
            <Swiper
                slidesPerView={2}
                centeredSlides={false}
                slidesPerGroupSkip={1}
                grabCursor={true}
                keyboard={{
                    enabled: true,
                }}
                breakpoints={{
                    769: {
                        slidesPerView: 2,
                        slidesPerGroup: 2,
                    },
                }}
                scrollbar={true}
                navigation={true}
                pagination={{
                    clickable: true,
                }}
                modules={[Keyboard, Scrollbar, Navigation, Pagination]}
                className="mySwiper"
            >

                <SwiperSlide>
                    <Product
                        title="bmw series 1 2010"
                        details={[2010, "10000km", "electric"]}
                        price="M5000"
                        location="maseru"
                        image="https://picsum.photos/id/1071/200/300"
                        date="13 days ago"

                    />
                </SwiperSlide>
                <Product
                    title="bmw series 1 2010"
                    details={[2010, "10000km", "electric"]}
                    price="M5000"
                    location="maseru"
                    image="https://picsum.photos/id/1071/200/300"
                    date="13 days ago"

                />
                <SwiperSlide>


                </SwiperSlide>

            </Swiper>
        </>
    );
}
