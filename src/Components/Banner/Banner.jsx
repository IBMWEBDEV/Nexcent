import React from 'react'
import Container from '../../Layouts/Container'
import banner from '../../assets/banner.png'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const Banner = () => {
  const settings = {
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
  };

  return (
    <div className="slider-container mb-10">
      <Slider {...settings}>
        
        <div className="bg-[#F5F7FA] py-[96px] font-inter">
          <Container>
            <div className="flex items-center justify-between gap-10">
              
              <div className="max-w-xl">
                <h1 className="font-semibold text-[64px] text-[#4D4D4D] leading-tight">
                  Lessons and insights{' '}
                  <span className="text-[#4CAF4F]">from 8 years</span>
                </h1>
                <p className="text-[#717171] font-normal text-[16px] mt-4">
                  Where to grow your business as a photographer: site or social media?
                </p>
                <button className="bg-[#4CAF4F] mt-6 py-2 px-6 rounded-xl text-white text-[16px] hover:bg-[#43a047] transition">
                  Register
                </button>
              </div>

              <div className="flex justify-center">
                <img className="w-[500px]" src={banner} alt="Banner" />
              </div>
            </div>
          </Container>
        </div>

        <div className="bg-[#E8F5E9] py-[96px] font-inter">
          <Container>
            <div className="flex items-center justify-between gap-10">
              <div className="max-w-xl">
                <h1 className="font-semibold text-[64px] text-[#4D4D4D] leading-tight">
                  Build your <span className="text-[#4CAF4F]">community</span> stronger
                </h1>
                <p className="text-[#717171] font-normal text-[16px] mt-4">
                  Grow your audience and engagement with professional insights.
                </p>
                <button className="bg-[#4CAF4F] mt-6 py-2 px-6 rounded-xl text-white text-[16px] hover:bg-[#43a047] transition">
                  Learn More
                </button>
              </div>
              <div className="flex justify-center">
                <img className="w-[500px]" src={banner} alt="Banner 2" />
              </div>
            </div>
          </Container>
        </div>
      </Slider>
    </div>
  )
}

export default Banner