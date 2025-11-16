import Slider from 'react-slick';
import './HomePageCss/FirstSection.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import img1 from '../../Assets/rbhome.jpg';
import img2 from '../../Assets/bg2.jpg';
import img3 from '../../Assets/bg3.jpg';
import img4 from '../../Assets/slider-02.jpg';
import img5 from '../../Assets/slider-03.jpg';


// import mobileImg1 from '../../Assets/MobileBanner/mobileBanner01.jpg'

import useIsMobile from '../../Hooks/IsmobileHook';

const images = [img1, img2, img3, img4, img5];
// const mobileBannerImage = [mobileImg1];

const sliderSettings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
};

const FirstSection = () => {
    const isMobile = useIsMobile();

    return (
        <div className="hero-slider-container" style={{ position: 'relative', overflow: 'hidden' }}>
            {/* Slider Images */}
            <Slider {...sliderSettings}>
                {images.map((image, index) => (
                    <div key={index}>
                        <div
                            className="slider-image"
                            style={{
                                backgroundImage: `url(${image})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                backgroundRepeat: 'no-repeat',
                                height: '750px',
                            }}
                        />
                    </div>
                ))}
            </Slider>
            <div className="hero-section-degins">
                <div className="lefdeginstdiv"></div>
                <div className="rightdegindiv"></div>
            </div>

            <div className="hero-fixed-overlay">
                <div className="scrolling-text-wrapper">
                    <div className="scrolling-text-inner">
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FirstSection;
