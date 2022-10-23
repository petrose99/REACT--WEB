import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";


// import required modules
import { Autoplay} from "swiper";

export default function App() {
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
                
                <SwiperSlide><img class="h-40 w-full md:h-60 md:w-4/5" src="https://picsum.photos/seed/picsum/200/300" alt="" /></SwiperSlide>
                <SwiperSlide><img class="h-40 w-full md:h-60"  src="https://picsum.photos/200/300?grayscale" alt="" /></SwiperSlide>
                <SwiperSlide><img class="h-40 w-full md:h-60"  src="https://picsum.photos/id/237/200/300" alt="" /></SwiperSlide>
                
            </Swiper>
        </>
    );
}
