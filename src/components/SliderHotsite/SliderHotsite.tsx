import { Swiper, SwiperSlide } from 'swiper/react';
import * as hotsites from "../../utils/hotsitesHandler"

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { EffectCoverflow, Pagination, Navigation } from 'swiper/modules';
import { useMouseContext } from '../../context/mouseContext';

const hotsitesArray = Object.entries(hotsites).map(([name, url]) => ({ name, url }));

export const SliderHotsite = () => {
    const {setCursorVariant} = useMouseContext();

    return (
        <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white pb-5 w-fit"
            onMouseEnter={() => setCursorVariant("titles")} onMouseLeave={() => setCursorVariant("default")}>
                Hotsites
            </h2>
            <Swiper
                effect={'coverflow'}
                grabCursor={true}
                centeredSlides={true}
                slidesPerView={'auto'}
                coverflowEffect={{
                    rotate: 50,
                    stretch: 0,
                    depth: 100,
                    modifier: 1,
                    slideShadows: true,
                }}
                pagination={true}
                navigation={true}
                modules={[EffectCoverflow, Pagination, Navigation]}
                className="mySwiper"
            >
                {hotsitesArray.map((hot, index) => (
                    <SwiperSlide key={index}>
                        <img src={hot.url} alt={hot.name} width={1280} height={720} loading="lazy" decoding="async" />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}


