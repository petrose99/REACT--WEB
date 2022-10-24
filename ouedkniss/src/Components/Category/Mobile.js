import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

import { Pagination } from "swiper";

export default function Mobile() {
    const categ = [
        "Boutique", "Vehicles", "Phones", "Clothes", "phone", "Accesories", "Jewellery", "Cosmetics",
        "Sports", "Job offers", "job demand", "services", "travelling", "Computing", "Equipment", "Vehicle Parts"
    ]
    return (
        <>
        <div >
            <Swiper pagination={true} modules={[Pagination]} className="mySwiper">
                <SwiperSlide>
                    <ul class="grid grid-cols-4">
                        {
                            categ.slice(0,8).map(name => <li>{name}</li>)
                        }
                    </ul>
                </SwiperSlide>
                <SwiperSlide>
                    <ul class="grid grid-cols-4">
                        {
                            categ.slice(8, 16).map(name => <li>{name}</li>)
                        }
                    </ul>
                </SwiperSlide>
            </Swiper>
        </div>
            
        </>
    )
}
