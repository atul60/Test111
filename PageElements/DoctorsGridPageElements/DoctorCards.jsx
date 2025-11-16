import "./DoctorsGridPageCss/DoctorCard.css";
import { FaStar, FaHeart, FaMapMarkerAlt } from "react-icons/fa";
import { LuBookText, LuDot } from "react-icons/lu";
import { useEffect, useState } from "react";
import DoctorDetailsPage from "./DoctorDetailsPage";
import defaultImg from "../../Assets/defaultImg.png";
import { ImLocation2 } from "react-icons/im";
import { FaRegStar, FaStarHalfAlt } from "react-icons/fa";

import pngLogo from "../../Assets/rbdLogo.png";

import { BiLink } from "react-icons/bi";
import { TruncateText } from "../../common/TruncateText";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function DoctorCard({ params }) {
  console.log("chk dr params", params);
  const [liked, setLiked] = useState(false);
  //   const [available, setAvailable] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const navigator = useNavigate();

  // console.log(params.id)

  //   useEffect(() => {
  //       setAvailable(params.availability);
  //   }, [params.availability]);

  const handleLikedBtn = (e) => {
    e.stopPropagation();
    setLiked((prev) => !prev);
  };

  const handleBookNow = (doctorInfo) => {
    console.log(doctorInfo);

    navigator("/appointment/date-and-time", { state: { doctor: doctorInfo } });
  };

  const handleViewProfile = (e) => {
    setShowModal(true);
  };
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} color="#FFD700" />);
    }
    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" color="#FFD700" />);
    }
    while (stars.length < 5) {
      stars.push(<FaRegStar key={`empty-${stars.length}`} color="#ccc" />);
    }
    return stars;
  };

  const handleCloseModal = () => setShowModal(false);

  const [copyText, setCopyText] = useState("Copy OPD Link");

 const handleCopyLink = (doctorId) => {
  const baseUrl = "https://rbdiagnostic.com";
  const formattedDoctorId = doctorId.trim().replace(/\s+/g, "_");
  const link = `${baseUrl}/doctor-booking?id=${formattedDoctorId}`;

  // ✅ Create hidden input and copy value
  const input = document.createElement("input");
  input.value = link;
  document.body.appendChild(input);
  input.select();
  document.execCommand("copy");
  document.body.removeChild(input);

  setCopyText("Copied!");
  setTimeout(() => setCopyText("Copy OPD Link"), 2000);
};




  return (
    <>
      <div className="doctor-card">
        <img className="RBDlogo-doctor" src={pngLogo} alt="RBD LOGO" />
        <div
          className="doctor-header"
          // onClick={handleBookNow}
          // onClick={handleViewProfile}
        >
          <img
            src={params?.DoctorPictureUrl || defaultImg}
            alt={params?.doctor_name}
            className="doctor-image"
          />
          <div className="doctorBasicDetails">
            <h3 className="doctor-name">Dr. {params?.doctor_name}</h3>
            <p className="doctor-role">
              {/* <TruncateText text={params?.specialization} maxLength={17} /> */}
              {params?.specialization}
            </p>
            <span style={{ fontSize: "12px", color: "#666", padding: "5px 0" }}>
              {/* {params?.Designation} */}
              <TruncateText text={params?.Designation} maxLength={20} />
            </span>
          </div>
        </div>

        <div className="doctor-details">
          {/* <div className="doctor-speciality">
            <span className="speciality-tag">{params?.Designation}</span>
          </div> */}
          <div className="doctor-meta">
            {/* <p
              style={{
                display: "flex",
                alignItems: "center",
                flexDirection: "column",
              }}
            >
              <strong>{params?.experience}+ yrs</strong> Experience
            </p> */}
            <div className="review-card-Div">
              {renderStars(Number(params.avgRating))}{" "}
              {/* <div style={{ marginLeft: "0.5rem" }}>
                {params.reviews} reviews
              </div> */}
            </div>
            <p
              style={{
                display: "flex",
                alignItems: "center",
                flexDirection: "column",
              }}
            >
              <strong>₹{params?.centers?.[0]?.Fees || 0}</strong>
            </p>
          </div>
          <div className="copyLink" onClick={() => handleCopyLink(params.doctor_name)}>
            <p>
              <BiLink /> {copyText}{" "}
            </p>
            <div className="locationMark">
              <ImLocation2 />
              {params?.centers
                ?.map((center) => center.center_name)
                .join(", ") || "NA"}
            </div>
            {/* <div className="locationMark">
  <ImLocation2 />
  <TruncateText
    text={
      params?.centers?.map((center) => center.center_name).join(", ") || "NA"
    }
    maxLength={12}
  />
</div> */}
          </div>
          {/* <div className="doctor-actions">
           
            <button
              className="rbdButton book-btn"
              onClick={() =>
                navigator(`/doctor/${params.doctor_id}`, { state: { doctor: params } })
              }
            >
              View Profile
            </button>
            <button
              className="rbdButton book-btn"
              onClick={() => handleBookNow(params)}
            >
              <span className='btn-text'>Book</span>
            </button>
          </div> */}
          <div className="doctor-actions">
            <button
              className="rbdButton book-btn"
              onClick={() =>
                navigator(`/doctor/${params.doctor_id}`, {
                  state: { doctor: params },
                })
              }
            >
              <span className="btn-text">View Profile</span>
            </button>
            <button
              className="rbdButton book-btn"
              onClick={() => handleBookNow(params)}
            >
              <span className="btn-text">Book</span>
            </button>
          </div>
        </div>
      </div>

      {showModal && (
        <DoctorDetailsPage doctor={params} onClose={handleCloseModal} />
      )}
    </>
  );
}
