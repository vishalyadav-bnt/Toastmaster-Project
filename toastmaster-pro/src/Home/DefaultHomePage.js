import React from 'react';
import Slider from 'react-slick';
import './DefaultHomePage.css'; // Ensure this path is correct
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import t1 from '../sidebar-image/t1.webp';

const DefaultHomePage = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1
  };

  return (
    <div className="default-home-page">
     
      {/* <Slider {...settings}>
        <div>
          <img src={t1} alt="Slide 1" className="slider-image" />
        </div>
        <div>
          <img src={t1} alt="Slide 2" className="slider-image" />
        </div>
        <div>
          <img src={t1} alt="Slide 3" className="slider-image" />
        </div>
      </Slider> */}
     </div>
  );
};

export default DefaultHomePage;
