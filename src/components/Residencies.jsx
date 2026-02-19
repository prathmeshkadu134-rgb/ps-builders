import React from 'react'
import './Residencies.css'
import {Swiper,SwiperSlide, useSwiper} from 'swiper/react'
import 'swiper/css'
import data from '../utils/slider.json';
import { sliderSetting } from '../utils/common';

const Residencies = () => {
  return (
    <section className='resident'>
        <div className="resident-container">
            <div className="re-head">
                <span className='best'>Best Choices</span><br/>
                <span className='popular'>Popular Residencies</span>
            </div>

          <Swiper {...sliderSetting}>
            <SliderButtons/>
          {data.map((card, i) => (
            <SwiperSlide key={i}>
              <div className="re-card">
                <img src={card.image} alt="" />
                <span className="re-price">
                  <span style={{color:'orange'}}>$</span>
                  <span>{card.price}</span>
                </span>
                <span className='c-name'>{card.name}</span>
                <span className='c-detail'>{card.detail}</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        </div>
    </section>
  )
}

export default Residencies

const SliderButtons = ()=>{
  const swiper = useSwiper();
  return(
    <div className="r-button">
      <button onClick={()=>swiper.slidePrev()}>&lt;</button>
      <button onClick={()=>swiper.slideNext()}>&gt;</button>
    </div>
  )
}