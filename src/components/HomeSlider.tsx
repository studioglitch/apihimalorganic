"use client"
import React from 'react';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import required modules from 'swiper/modules'
import { Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import Image from 'next/image';

const HomeSlider = () => {
  return (
    <div className='homeSlider'>
        <div className='container'>
            <Swiper 
                navigation={true} 
                modules={[Navigation]} 
                className="mySwiper">
                    <SwiperSlide>
                        <div className='item'>
                            <Image src={"/slide1.jpg"} alt="slide1" width={2220} height={912} loading='eager' className='w-full rounded-2xl'/>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='item'>
                            <Image src={"/slide1.jpg"} alt="slide1" width={2220} height={912} loading='eager' className='w-full rounded-2xl'/>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='item'>
                            <Image src={"/slide1.jpg"} alt="slide1" width={2220} height={912} loading='eager' className='w-full rounded-2xl'/>
                        </div>
                    </SwiperSlide>
                

            </Swiper>
        </div>
    </div>
  )
}

export default HomeSlider