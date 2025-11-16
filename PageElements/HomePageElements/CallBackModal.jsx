import React, { useState } from "react";
import { getCallBack } from "../../api/api";
import rbdLogo from "../../Assets/logo.png"; // ✅ Replace with your logo path
import toast from "react-hot-toast";

export default function CallbackModal({ onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    comment: "",
  });

  const [successModal, setSuccessModal] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleReset = () => {
    setFormData({ name: "", mobile: "", email: "", comment: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nameParts = formData.name.trim().split(" ");
    const first_name = nameParts[0] || "";
    const last_name = nameParts.slice(1).join(" ") || "";

    const payload = {
      first_name,
      last_name,
      phone_number: formData.mobile,
      email: formData.email,
      comment: formData.comment,
      prescription: "",
    };

    try {
      const response = await getCallBack(payload);
      console.log("Form submitted successfully:", response);
      handleReset();
      setSuccessModal(true); 
    } catch (error) {
      console.error("Error submitting form:", error);
    //   alert("There was an error submitting the form. Please try again.");
    toast.error(error?.response?.data?.message || error?.message)
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      {/* ✅ Main Callback Modal */}
      <div
        style={{
          background: "#cbe8e4ff",
          borderRadius: "8px",
          padding: "30px 30px 25px 30px",
          width: "90%",
          maxWidth: "450px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
          position: "relative",
          fontFamily: "Arial, sans-serif",
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            right: "15px",
            top: "15px",
            background: "transparent",
            border: "none",
            fontSize: "20px",
            cursor: "pointer",
          }}
        >
          ✕
        </button>

        {/* Heading */}
        <div>
          <h4
            style={{
              marginTop: 0,
              color: "#0FB7A4",
              fontSize: "18px",
              fontWeight: "bold",
            }}
          >
            NEED HELP?
          </h4>
          <h5
            style={{
              marginTop: "-10px",
              marginBottom: "20px",
              color: "#0FB7A4",
              fontWeight: "bold",
            }}
          >
            REQUEST A CALL BACK
          </h5>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <label style={{ display: "block", marginBottom: "5px", color: "#333" }}>
            Name <span style={{ color: "red" }}>*</span>
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px",
              marginBottom: "15px",
            }}
          />

          <label style={{ display: "block", marginBottom: "5px", color: "#333" }}>
            Mobile No. <span style={{ color: "red" }}>*</span>
          </label>
          <input
            type="tel"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px",
              marginBottom: "15px",
            }}
          />

          <label style={{ display: "block", marginBottom: "5px", color: "#333" }}>
            Email address <span style={{ color: "red" }}>*</span>
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px",
              marginBottom: "15px",
            }}
          />

          <label style={{ display: "block", marginBottom: "5px", color: "#333" }}>
            Comment <span style={{ color: "red" }}>*</span>
          </label>
          <textarea
            name="comment"
            value={formData.comment}
            onChange={handleChange}
            maxLength="150"
            required
            rows="4"
            style={{
              width: "100%",
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px",
              resize: "none",
              boxSizing: "border-box",
            }}
          ></textarea>

          {/* Character Counter */}
          <div
            style={{
              textAlign: "right",
              fontSize: "12px",
              color: "#555",
              marginTop: "4px",
              marginBottom: "10px",
            }}
          >
            {formData.comment.length}/150
          </div>

          {/* Buttons */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "15px",
              marginTop: "20px",
            }}
          >
            <button
              type="button"
              onClick={handleReset}
              style={{
                backgroundColor: "#706b6bff",
                color: "white",
                border: "none",
                padding: "10px 0",
                borderRadius: "4px",
                cursor: "pointer",
                width: "120px",
                textAlign: "center",
                fontSize: "15px",
              }}
            >
              Reset
            </button>
            <button
              type="submit"
              style={{
                backgroundColor: "#0FB7A4",
                color: "white",
                border: "none",
                padding: "10px 0",
                borderRadius: "4px",
                cursor: "pointer",
                width: "120px",
                textAlign: "center",
                fontSize: "15px",
              }}
            >
              Submit
            </button>
          </div>
        </form>
      </div>

      {/* ✅ Success Modal (Inline Design) */}
      {successModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 2000,
          }}
        >
          <div
            style={{
              backgroundColor: "#fff",
              borderRadius: "20px",
              padding: "40px 30px",
              width: "90%",
              maxWidth: "500px",
              textAlign: "center",
              boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
              animation: "fadeIn 0.3s ease",
            }}
          >
            <img
              src={rbdLogo}
              alt="RB Diagnostic"
              style={{
                width: "120px",
                marginBottom: "20px",
              }}
            />
            <p
              style={{
                fontSize: "18px",
                color: "#555",
                lineHeight: "1.5",
                marginBottom: "25px",
              }}
            >
              Thank you for contacting <b>RB Diagnostics</b>. One of our
              representatives will be in touch with you shortly.
            </p>
            <button
              onClick={() => {
                setSuccessModal(false);
                onClose();
              }}
              style={{
                backgroundColor: "#E53935",
                color: "#fff",
                border: "none",
                borderRadius: "30px",
                padding: "10px 40px",
                fontSize: "16px",
                cursor: "pointer",
                boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
