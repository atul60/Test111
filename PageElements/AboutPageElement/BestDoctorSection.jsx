import Slider from 'react-slick';
import BestDoctorsList from '../../DB/BestDoctorsList.jsx';
import AnimatedText from '../../AnimatedText.jsx';
import './AboutPageElementCss/BestDocTSection.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import defaultImg from '../../Assets/defaultImg.png'

import { FaStar, FaHeart, FaMapMarkerAlt } from 'react-icons/fa';
import { BsHospitalFill } from "react-icons/bs";

export default function BestDoctSection() {
    const settings = {
        dots: false,
        infinite: true,
        speed: 600,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1
                }
            }
        ]
    };

    return (
        <div className="bestDoctSection">
            <div className="packageUpperSection">
                <h4 className="rb-headingTag pk-tag">Best Doctors</h4>
                <AnimatedText tag="h2" type="words" y={30} className="rb-title pk-title">
                    Experts Behind Your Health
                </AnimatedText>
            </div>

            <div className="doctors-card-carousel">
                <Slider {...settings}>
                    {BestDoctorsList.map((doctor, index) => (
                        <div className="expert-doctor-card-wrapper" key={index}>
                            <div className="expert-doctors-card">

                                <div className="doctorsImgSec">
                                    <img src={doctor.imageUrl || defaultImg} alt={doctor.name} className="doctor-image" />
                                </div>


                                <div className="doctor-info" >
                                    <div className="specialityAndAvailability">
                                        <div className="specialty">{doctor.specialty}</div>
                                    </div>

                                    <div className="doctor-name-status">
                                        <span className="doctor-name">{doctor.name}</span>
                                    </div>

                                    <div className="location" style={{ marginTop: "0.3rem" }}>
                                        <FaMapMarkerAlt /> {doctor.location}
                                    </div>
                                </div>


                            </div>
                        </div>
                    ))}
                </Slider>
            </div>
        </div>
    );
}
