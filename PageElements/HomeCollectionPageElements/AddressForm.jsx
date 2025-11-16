import React, { useEffect, useState, } from "react";
import "./HomeCollectionCss/AddressForm.css";
import { useNavigate } from "react-router-dom";
import { formatDate } from "../../utils/helper";
import { useFormik } from "formik";
import * as Yup from "yup";
import ModalWithMap from "./ModalWithMap";
import { FaLocationCrosshairs } from "react-icons/fa6";

const AddressForm = ({ formData, setFormData, setFormValid ,onEditProfile}) => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentLocation, setCurrentLocation] = useState({
      lat: 22.5754,
      lng: 88.4791,
      selected: false,
    });

  const validationSchema = Yup.object({
    address: Yup.string().required("Address is required"),
    city: Yup.string().required("City is required"),
    state: Yup.string().required("State is required"),
    Zipcode: Yup.string()
      .matches(/^[0-9]{6}$/, "Pincode must be exactly 6 digits")
      .required("Pincode is required"),
    landmark: Yup.string().nullable(),
  });

  // ✅ Formik setup
  const formik = useFormik({
    initialValues: {
      address: formData.address || "",
      state: formData.state || "West Bengal",
      city: formData.city || "Kolkata",
      Zipcode: formData.Zipcode || "",
      landmark: formData.landmark || "",
    },
    validationSchema,
    validateOnMount: true,
    onSubmit: (values) => {
      setFormData({ ...formData, ...values });
      console.log("Address data saved ✅", values);
      // navigate("/next-step") // if needed
    },
  });
   useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      ...formik.values,
    }));
  }, [formik.values, setFormData]);

  useEffect(() => {
    setFormValid(formik.isValid);
  }, [formik.isValid]);

  const handleLocationClick = () => {
    setIsModalOpen(true);
  };

  const handleLocationConfirm = (coords) => {
    setCurrentLocation({ ...coords, selected: true });
    setFormData((prev) => ({
    ...prev,
    latitude: coords.lat,
    longitude: coords.lng,
  }));
    setIsModalOpen(false);
  };
  return (
    <div className="address-form-main">
      {/* LEFT SIDE - BASIC INFO CARD */}
      <div className="basic-info-box">
        <div className="basic-info-header">
          <h3>Basic Information</h3>
          <button className="edit-btn" onClick={onEditProfile}>
            ✏️ Edit
          </button>
        </div>

        <div className="basic-info-details">
          {/* {formData?.PFirstName && ( */}
          <div className="info-item">
            <span className="info-label">Name</span>
            <span className="info-value">
              {formData.PFirstName} {formData.PLastName}
            </span>
          </div>

          {/* )} */}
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
          {/* {formData?.dateofbirth && ( */}
          <div className="info-item">
            <span className="info-label">Date of Birth</span>
            <span className="info-value">{formatDate(formData.dateofbirth)}</span>
          </div>

          {/* )} */}
          {formData?.email && (
            <div className="info-item">
              <span className="info-label">Email</span>
              <span className="info-value">{formData.email}</span>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT SIDE - ADDRESS FORM */}
      <div className="address-form">
        <h2 className="form-heading">Address Information</h2>

        {/* Address field full width */}
        <div className="form-row address-landmark">
          <div className="form-group">
            <label>
              Address <span>*</span>
            </label>
            <input
              type="text"
              name="address"
              placeholder="Enter full address"
              value={formik.values.address}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.address && formik.errors.address && (
              <span className="error-text">{formik.errors.address}</span>
            )}
          </div>
            <div className="form-group">
            <label>Landmark (Optional)</label>
            <input
              type="text"
              name="landmark"
              placeholder="Near XYZ Hospital"
              value={formik.values.landmark}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </div>
        </div>

        {/* State, City, Pincode, Landmark */}
        <div className="form-row state-city-pincode-landmark">
          <div className="form-group">
            <label>
              State <span>*</span>
            </label>
            <input
              type="text"
              name="state"
              value={formik.values.state}
              readOnly
            />
          </div>

          <div className="form-group">
            <label>
              City <span>*</span>
            </label>
            <select
              name="city"
              value={formik.values.city}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            >
              <option value="">Select City</option>
              <option value="Kolkata">Kolkata</option>
              <option value="Howrah">Howrah</option>
            </select>
            {formik.touched.city && formik.errors.city && (
              <span className="error-text">{formik.errors.city}</span>
            )}
          </div>

          <div className="form-group">
            <label>
              Pincode <span>*</span>
            </label>
            <input
              type="text"
              name="Zipcode"
              placeholder="700001"
              maxLength="6"
              value={formik.values.Zipcode}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, ""); // allow only numbers
                formik.setFieldValue("Zipcode", value);
              }}
              onBlur={formik.handleBlur}
            />
            {formik.touched.Zipcode && formik.errors.Zipcode && (
              <span className="error-text">{formik.errors.Zipcode}</span>
            )}
          </div>
          <div className="form-group">
          <button type="button" className="" onClick={handleLocationClick}>
           <span className="btn-text">
                <FaLocationCrosshairs />{" "}
                {currentLocation.selected
                  ? "Location Selected"
                  : "Use current location"}
                {currentLocation.selected && (
                  <span
                    style={{
                      color: "green",
                      marginLeft: 8,
                      fontWeight: 600,
                      fontSize: "1.2em",
                    }}
                  >
                    ✔
                  </span>
                )}
              </span>
          </button>
        </div>

        
        </div>

        {/* <div className="location-btn-row">
          <button type="button" className="location-btn" onClick={handleLocationClick}>
            📍 Set Location
          </button>
        </div> */}
      </div>

      {isModalOpen && (
              <ModalWithMap
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={handleLocationConfirm}
                defaultLocation={currentLocation}
              />
            )}
    </div>
  );
};

export default AddressForm;
