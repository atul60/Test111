import React, { useState } from "react";
import "./CorporateWellnessPageCss/CorporateAndEnquirySection.css";

import { FaUser, FaPhoneAlt, FaBuilding } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { FaLocationDot } from "react-icons/fa6";
import { postContactUs } from "../../api/api";
import AnimatedText from "../../AnimatedText";
import toast from "react-hot-toast";

export default function CorporateAndEnquirySection() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [errors, setErrors] = useState({});
  const [payload, setPayload] = useState({
    name: "",
    mobile: "",
    email: "",
    // company: '',
    // location: '',
    // services: [],
    message: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPayload((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    setPayload((prev) => {
      const updatedServices = checked
        ? [...prev.services, value]
        : prev.services.filter((service) => service !== value);
      return { ...prev, services: updatedServices };
    });
  };

  // validation
  const validateForm = () => {
    const newErrors = {};

    if (!payload.name.trim()) {
      newErrors.name = "Full name is required";
    }

    if (!payload.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!payload.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^[0-9]{10}$/.test(payload.mobile)) {
      newErrors.mobile = "Mobile number must be 10 digits";
    }

    if (!payload.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // const handleSubmit = (e) => {
  //     e.preventDefault();
  //     console.log("payload====>",payload);
  //     // Handle form submission logic here
  // };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      fetchPostContactUs(payload);
    }
  };

  // calling api

  const fetchPostContactUs = async (data) => {
    try {
      setLoading(true);
      setMessage("");

      const res = await postContactUs(data);

      if (res?.data?.status === true) {
        setMessage(res?.data?.message || "Thank you for contacting us!");
        // setShowPopup(true);
        setPayload({ name: "", mobile: "", email: "", message: "" });
        setErrors({});
        toast.success(res?.data?.message);
      } else {
        setMessage("Something went wrong. Please try again.");
        toast.error("Something went wrong. Please try again.");
        setPayload({ name: "", mobile: "", email: "", message: "" });
      }
    } catch (err) {
      console.error("Error submitting contact request:", err);
      setMessage("Server error. Please try again later.");
      toast.error(
        err?.response?.data?.message || "Server error. Please try again later."
      );
      setPayload({ name: "", mobile: "", email: "", message: "" });
    } finally {
      setLoading(false);
    }
  };
  console.log("message =====>", message);

  return (
    <div
      className="corporateAndEnquiryContainer"
      style={{
        display: "flex",
        gap: "2rem",
        flexWrap: "wrap",
        padding: "2rem",
      }}
    >
      <div className="ceLeftSection" style={{ flex: 1, minWidth: "300px" }}>
        <AnimatedText tag="h2" type="words" y={30} className="WellnessHeading">
          For Corporates
        </AnimatedText>
        <p>
          In today’s fast-paced business environment, employee well-being is
          more than a perk—it’s a strategic advantage. RB Diagnostics recognizes
          this critical link and offers tailor-made corporate wellness solutions
          aimed at fostering a healthier, more productive workforce.
        </p>
        <p>
          At the heart of their initiative is the idea that healthy employees
          form the bedrock of a thriving organization. By partnering with RB
          Diagnostics, companies can implement comprehensive health programs
          that proactively address physical, mental, and preventive care. These
          programs are designed to curb absenteeism, lower healthcare costs, and
          improve overall job satisfaction and performance.
        </p>
        <h3>
          <strong>What RB Diagnostics Offers: </strong>
        </h3>
        <p>
          <strong>• Customizable Health Packages:</strong> From basic check ups
          to advanced diagnostic profiles (including pathology, radiology, CT,
          MRI, etc.), RB Diagnostics curates health packages that suit the
          specific needs and risks of any industry.
        </p>

        <p>
          <strong>• On-site & Remote Services:</strong> Whether at the workplace
          or via their mobile teams, RB Diagnostics ensures seamless access to
          healthcare with options such as free home sample collection, on-site
          screenings, and easy online report delivery.
        </p>

        <p>
          <strong>• Fast & Digital-First Reporting:</strong> Leveraging their
          NABL accredited labs and robust digital platform, RB Diagnostics
          delivers timely, reliable reports via email, kiosks, or
          app—streamlining medical feedback and follow-up.
        </p>

        <p>
          <strong>• Long-term Health Tracking:</strong> With features like a
          patient portal storing up to 10 years of historical data—including
          test trends and graphical insights—organizations can track employee
          health trajectories over time, enabling targeted interventions.
        </p>

        <p>
          <strong>• Holistic Efficiency Gains:</strong> Corporate wellness isn’t
          just about care—it’s about performance. Healthy employees are less
          likely to take sick leave, often deliver higher productivity, and
          contribute to a positive workplace culture.
        </p>
        <br />
        <p>
          By collaborating with RB Diagnostics, companies aren’t just checking
          boxes — they’re building a culture where health and performance go
          hand in hand. It’s an investment in people, productivity, and
          long-term organizational strength.
        </p>
      </div>

      <div className="ceRightSectionContent">
        <AnimatedText tag="h2" type="words" y={30}>
          Enquiry Form
        </AnimatedText>
        <div className="ceRightSection">
          <form onSubmit={handleSubmit} className="enquiryForm">
            <div className="input-icon-group">
              <FaUser className="input-icon" />
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={payload.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="input-icon-group">
              <FaPhoneAlt className="input-icon" />
              <input
                type="tel"
                name="mobile"
                placeholder="Mobile Number"
                value={payload.mobile}
                onChange={handleInputChange}
                required
                maxLength={10}
                pattern="[0-9]{10}"
                onInput={(e) => {
                  e.target.value = e.target.value.replace(/[^0-9]/g, "");
                }}
              />
            </div>

            <div className="input-icon-group">
              <IoMdMail className="input-icon" />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={payload.email}
                onChange={handleInputChange}
                required
              />
            </div>
            {/* 
                        <div className="input-icon-group">
                            <FaBuilding className="input-icon" />
                            <input type="text" name="company" placeholder="Company Name" value={formData.company} onChange={handleInputChange} />
                        </div> */}

            {/* <div className="input-icon-group">
                            <FaLocationDot className="input-icon" />
                            <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleInputChange} />
                        </div> */}

            {/* <label className="form-label">Service Required*</label>
                        <div className="checkbox-group">
                            <label className="checkbox-label">
                                <input
                                    type="checkbox"
                                    value="Pre-employment Check-up"
                                    onChange={handleCheckboxChange}
                                    checked={formData.services.includes("Pre-employment Check-up")}
                                />
                                Pre-employment Check-up
                            </label>

                            <label className="checkbox-label">
                                <input
                                    type="checkbox"
                                    value="Annual Health Checkup"
                                    onChange={handleCheckboxChange}
                                    checked={formData.services.includes("Annual Health Checkup")}
                                />
                                Annual Health Checkup
                            </label>

                            <label className="checkbox-label">
                                <input
                                    type="checkbox"
                                    value="Others"
                                    onChange={handleCheckboxChange}
                                    checked={formData.services.includes("Others")}
                                />
                                Others
                            </label>
                        </div> */}

            <div className="input-icon-group">
              <textarea
                className="message"
                name="message"
                placeholder="Message"
                rows="4"
                value={payload.message}
                onChange={handleInputChange}
              ></textarea>
            </div>
            <button type="submit" className="rbdButton">
              <span className="btn-text">Submit</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
