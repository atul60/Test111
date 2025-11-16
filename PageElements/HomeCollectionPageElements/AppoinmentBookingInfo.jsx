import React, { useEffect, useState } from "react";
import "./HomeCollectionCss/AppoinmentBookingInfo.css";
import { generateTimeRanges } from "../../utils/helper";
import { timeInterval } from "../../DB/TimeList";
import { useFormik } from "formik";
import * as Yup from "yup";
import { getReferralDoctor } from "../../api/api";
import toast from "react-hot-toast";
import ReferralDoctorModal from "./ReferralDoctorModal";
import { MdOutlineAttachFile } from "react-icons/md";
import { FaLocationCrosshairs } from "react-icons/fa6";

const AppointmentBooking = ({
  formData,
  setFormData,
  setFormValid,
  onEditProfile,
  onEditAddress,
}) => {
  const timeList = generateTimeRanges(timeInterval, 60);
  const [loading, setLoading] = useState(false);
  const [referralDoctorList, setReferralDoctorList] = useState([]);
  const [showReferralModal, setShowReferralModal] = useState(false);
  const [referralDoctorSearch, setReferralDoctorSearch] = useState("");

  // ✅ Validation Schema
  const validationSchema = Yup.object({
    preferredDate: Yup.date()
      .required("Appointment date is required")
      .min(new Date().toISOString().split("T")[0], "Date cannot be in the past"),
    preferredTime: Yup.string().required("Appointment time is required"),
    ref_doctor: Yup.string().required("Referral doctor is required"),
    prescription: Yup.mixed()
      .required("Prescription file is required")
      .test(
        "fileType",
        "Only PDF, JPG, JPEG, PNG files are allowed",
        (value) => {
          if (!value) return false;
          const allowedTypes = [
            "application/pdf",
            "image/jpeg",
            "image/png",
            "image/jpg",
          ];
          return allowedTypes.includes(value.type);
        }
      ),
  });

  // ✅ Formik Setup
  const formik = useFormik({
    initialValues: {
      preferredDate: formData.preferredDate || "",
      preferredTime: formData.preferredTime || "",
      ref_doctor: formData.ref_doctor || "",
      prescription: formData.prescription || null,
    },
    validationSchema,
    onSubmit: (values) => {
      const updatedData = { ...formData, ...values };
      setFormData(updatedData);
      console.log("✅ Appointment data saved:", updatedData);
      setFormValid(true);
    },
  });

  // ✅ Sync with parent
  useEffect(() => {
    if (formik.isValid && Object.values(formik.values).every((v) => v)) {
      setFormValid(true);
      setFormData((prev) => ({ ...prev, ...formik.values }));
    } else {
      setFormValid(false);
    }
  }, [formik.values, formik.isValid]);

  // ✅ Handle change
  const handleChange = (e) => {
  const { name, value } = e.target;

  // Always update Formik’s internal state
  formik.handleChange(e);

  // Custom logic for specific fields
  if (name === "preferredTime") {
    // Example: "10:00 AM - 11:00 AM"
    const [start, end] = value.split(" - ");

    setFormData((prev) => ({
      ...prev,
      preferredTime: value,
      Rtime: start?.trim() || "",
      APPToTime: end?.trim() || "",
    }));
  } else {
    // Default: sync field with parent formData
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
};


  // ✅ Referral doctor modal handling
  const handleOpenReferral = () => setShowReferralModal(true);

 const handleReferralSelect = (doctor) => {
  // doctor = { name: "Dr. XYZ", id: "123" }
console.log("Selected Doctor:", doctor);
  formik.setFieldValue("ref_doctor", doctor.name);
  setFormData((prev) => ({
    ...prev,
    ref_doctor: doctor.name,
    ref_doctorID: doctor.id,
  }));
  console.log("Updated Form Data:", formData);

  
  
  setShowReferralModal(false);
};


  const handleFindReferralDoctor = async (e) => {
    const value = e.target.value;
    setReferralDoctorSearch(value);
    if (value.length >= 2) {
      try {
        setLoading(true);
        const res = await getReferralDoctor({ name: value });
        setReferralDoctorList(res?.data?.data || []);
      } catch (error) {
        toast.error("Error fetching referral doctors");
      } finally {
        setLoading(false);
      }
    }
  };

  // ✅ File upload validation
  const handlePrescriptionChange = (e) => {
    const file = e.target.files[0];
    formik.setFieldTouched("prescription", true);

    if (file) {
      const allowedTypes = ["application/pdf", "image/jpeg", "image/png"];
      if (!allowedTypes.includes(file.type)) {
        formik.setFieldError(
          "prescription",
          "Only PDF, JPG, JPEG, PNG files are allowed"
        );
        formik.setFieldValue("prescription", null);
        return;
      }

      formik.setFieldValue("prescription", file);
      setFormData((prev) => ({ ...prev, prescription: file.name }));
    }
  };

  return (
    <div className="appointment-main">
      {/* ✅ Basic Info Box */}
      <div className="info-box">
        <div className="info-header">
          <h3>Basic Information</h3>
          <button className="edit-btn" onClick={onEditProfile}>
            ✏️ Edit
          </button>
        </div>

        <div className="info-item">
          <span className="info-label">Name</span>
          <span className="info-value">
            {formData.PFirstName} {formData.PLastName}
          </span>
        </div>

        {formData?.PSex && (
          <div className="info-item">
            <span className="info-label">Gender</span>
            <span className="info-value">
              {formData.PSex === "M" ? "Male" : "Female"}
            </span>
          </div>
        )}

        {formData?.mobile_no && (
          <div className="info-item">
            <span className="info-label">Mobile</span>
            <span className="info-value">{formData.mobile_no}</span>
          </div>
        )}

        <div className="info-item">
          <span className="info-label">Date of Birth</span>
          <span className="info-value">{formData.dateofbirth}</span>
        </div>

        {formData?.email && (
          <div className="info-item">
            <span className="info-label">Email</span>
            <span className="info-value">{formData.email}</span>
          </div>
        )}
      </div>

      {/* ✅ Address Info Box */}
      <div className="info-box">
        <div className="info-header">
          <h3>Address Information</h3>
          <button className="edit-btn" onClick={onEditAddress}>
            ✏️ Edit
          </button>
        </div>

        <div className="info-item">
          <span className="info-label">Address</span>
          <span className="info-value">{formData?.address}</span>
        </div>

        <div className="info-item">
          <span className="info-label">State</span>
          <span className="info-value">{formData?.state}</span>
        </div>

        <div className="info-item">
          <span className="info-label">City</span>
          <span className="info-value">{formData?.city}</span>
        </div>

        <div className="info-item">
          <span className="info-label">Pincode</span>
          <span className="info-value">{formData?.Zipcode}</span>
        </div>

        <div className="info-item">
          <span className="info-label">Landmark</span>
          <span className="info-value">{formData?.landmark}</span>
        </div>
      </div>

      {/* ✅ Appointment Form */}
      <div className="booking-form">
        <h2 className="form-heading">Book Appointment</h2>

        {/* <div className="form-row"> */}
        <div className="form-grid">
          <div className="form-group">
            <label>
              Appointment Date <span>*</span>
            </label>
            <input
              type="date"
              name="preferredDate"
              value={formik.values.preferredDate}
              onChange={handleChange}
              onBlur={formik.handleBlur}
              min={new Date().toISOString().split("T")[0]}
              max={(() => {
                const today = new Date();
                const future = new Date();
                future.setDate(today.getDate() + 15);
                return future.toISOString().split("T")[0];
              })()}
            />
            {formik.touched.preferredDate && formik.errors.preferredDate && (
              <span className="error-text">{formik.errors.preferredDate}</span>
            )}
          </div>

          <div className="form-group">
            <label>
              Appointment Time <span>*</span>
            </label>
            <select
              name="preferredTime"
              value={formik.values.preferredTime}
              onChange={handleChange}
              onBlur={formik.handleBlur}
            >
              <option value="">-- Select Time Slot --</option>
              {timeList.map((timeSlot) => (
                <option key={timeSlot} value={timeSlot}>
                  {timeSlot}
                </option>
              ))}
            </select>
            {formik.touched.preferredTime && formik.errors.preferredTime && (
              <span className="error-text">{formik.errors.preferredTime}</span>
            )}
          </div>
        </div>

        <div className="form-grid button-row">
          <button
            type="button"
            className="action-btn"
            onClick={handleOpenReferral}
          >
            Choose Referral Doctor
          </button>

          {formik.touched.referralDoctor && formik.errors.referralDoctor && (
            <span className="error-text">{formik.errors.referralDoctor}</span>
          )}

          <button
            type="button"
            className="action-btn"
            onClick={() =>
              document.getElementById("prescriptionUpload").click()
            }
          >
            <MdOutlineAttachFile /> Upload Prescription
          </button>

          <input
            type="file"
            id="prescriptionUpload"
            name="prescription"
            accept=".pdf,.jpg,.jpeg,.png"
            style={{ display: "none" }}
            onChange={handlePrescriptionChange}
          />

          {formik.touched.prescription && formik.errors.prescription && (
            <span className="error-text">{formik.errors.prescription}</span>
          )}

          {formik.values.prescription && !formik.errors.prescription && (
            <span style={{ marginLeft: "10px", color: "green" }}>
              {formik.values.prescription.name}
            </span>
          )}
        </div>
      </div>

      {/* ✅ Referral Doctor Modal */}
      {showReferralModal && (
        <ReferralDoctorModal
          onClose={() => setShowReferralModal(false)}
          onChange={handleFindReferralDoctor}
          referralDoctorList={referralDoctorList}
          referralDoctor={referralDoctorSearch}
          onSelect={handleReferralSelect}
        />
      )}
    </div>
  );
};

export default AppointmentBooking;
