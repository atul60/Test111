import { use, useEffect, useState } from "react";
import "./HomeCollectionCss/AppointmentSection.css";
import { FaLocationCrosshairs } from "react-icons/fa6";
import img from "../../Assets/man.png";
import TableComponent from "../../common/TableComponent";
import { useCart } from "../../Contexts/Cart.contexts";
import { Button } from "@mui/material";
import "react-datepicker/dist/react-datepicker.css";
import { MdOutlineAttachFile } from "react-icons/md";

import {
  bookHomeCollection,
  checkValidAppointment,
  getOtp,
  getProfileStatus,
  getReferralDoctor,
  getTestList,
  getVisitLog,
  registeredPatient,
  validateOtp,
} from "../../api/api";
import HomeCollectionUpdate from "./HomeCollectionUpdate";
import VerificationProfile from "./VerificationProfile";
import { useNavigate } from "react-router-dom";
import OtpValidate from "./OtpValidate";
import toast from "react-hot-toast";
import {
  convertToMMDDYYYY,
  formatDate,
  formatDateForInput,
  generateTimeRanges,
} from "../../utils/helper";
import * as Yup from "yup";
import CurrentLocation from "./ModalWithMap";
import ModalWithMap from "./ModalWithMap";
import DatePicker from "react-datepicker";
import { timeInterval } from "../../DB/TimeList";
import ReferralDoctorModal from "./ReferralDoctorModal";

export default function AppointmentSection() {
  const timeList = generateTimeRanges(timeInterval, 60);
  const { cartItems } = useCart();
  const [showModal, setShowModal] = useState(false);
  const [testList, setTestList] = useState([]);
  const [profileData, setProfileData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toggle, setToggle] = useState(false);
  const [showVerification, setShowVerification] = useState(true);
  const [showOtp, setShowOtp] = useState(false);
  const [profileList, setProfileList] = useState([]);
  const [error, setError] = useState({});
  const [selectedPatient, setSelectedPatient] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [patientType, setPatientType] = useState("");
  const [showPatientType, setShowPatientType] = useState(false);
  const [currentLocation, setCurrentLocation] = useState({
    lat: 22.5754,
    lng: 88.4791,
    selected: false,
  });
  const [newPatientId, setNewPatientId] = useState("");
  const [isOtpVerified, setIsOtpverified] = useState(false);
  const [formData, setFormData] = useState({
    user_id: "",
    mobile_no: "",
    Alt_mobile_no: "",
    PFirstName: "",
    PLastName: "",
    email: "",
    dateofbirth: "",
    PSex: "M",
    address: "",
    City: "Kolkata",
    landmark: "",
    State: "West Bengal",
    Zipcode: "",
    preferredDate: "",
    preferredTime: "",
    Rtime: "",
    APPToTime: "",
    prescription: "",
  });

  const [showReferralModal, setShowReferralModal] = useState(false);
  const [referralDoctor, setReferralDoctor] = useState("");
  const [referralDoctorList, setReferalDoctorList] = useState([]);

  const fetchReferralDoctorList = async () => {
    const payload = {
      name: referralDoctor,
    };
    try {
      setLoading(true);
      const res = await getReferralDoctor(payload);
      console.log("Referral Doctor List:", res);
      setReferalDoctorList(res?.data?.data);
    } catch (error) {
      toast.error("Error fetching test list:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFindReferralDoctor = (e) => {
    setReferralDoctor(e.target.value);
    if (e.target.value.length >= 2) {
      fetchReferralDoctorList();
    }
  };
  const totalPrice = String(
    cartItems.reduce((sum, item) => sum + (Number(item.price) || 0), 0)
  );

  const validationSchema = Yup.object({
    mobile_no: Yup.string()
      .required("Mobile number is required")
      .matches(/^[0-9]{10}$/, "Mobile must be 10 digits"),
    PFirstName: Yup.string().required("First name is required"),
    PLastName: Yup.string().required("Last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    dateofbirth: Yup.string().required("Date of birth is required"),
    address: Yup.string().required("Address is required"),
    Zipcode: Yup.string()
      .required("Pincode is required")
      .matches(/^[0-9]{6}$/, "Pincode must be 6 digits"),
    City: Yup.string().required("City is required"),
    State: Yup.string().required("State is required"),
    prescription: Yup.mixed()
      .required("Prescription is required")
      .test(
        "fileFormat",
        "Only PDF, JPG, JPEG, PNG files are allowed",
        (value) =>
          value &&
          ["application/pdf", "image/jpeg", "image/png"].includes(value.type)
      ),
  });

  const handlePrescriptionChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const allowedTypes = ["application/pdf", "image/jpeg", "image/png"];
      if (!allowedTypes.includes(file.type)) {
        setError((prev) => ({
          ...prev,
          prescription: "Only PDF, JPG, JPEG, PNG files are allowed",
        }));
        setFormData((prev) => ({ ...prev, prescription: "" }));
        return;
      }

      // ✅ valid file
      setFormData((prev) => ({ ...prev, prescription: file }));
      setError((prev) => ({ ...prev, prescription: "" }));
    }
  };

  const navigate = useNavigate();
  useEffect(() => {
    fetchTestListData();
    handleVisitLog();
  }, []);

  useEffect(() => {
    if ((formData?.mobile_no || "").toString().length === 10) {
      console.log("Mobile number is valid:", formData?.mobile_no);
      handleCheckProfile();
    }
  }, [toggle, formData?.mobile_no]);

  const getDeviceType = () => {
    const ua = navigator.userAgent;
    if (/Mobi|Android|iPhone|iPad|iPod|Opera Mini|IEMobile/i.test(ua)) {
      return "Mobile";
    }
    return "Desktop";
  };

  const handleVisitLog = async () => {
    const todaysDate = new Date();
    const payload = {
      deviceType: getDeviceType(),
      deviceId: "Unknown",
      userType: "Guest",
      screens: "Home Collection",
      screenName: "Home Collection Page",
      graphScreen: "HC",
      methodName: "home-collection booking",
      mobileNumber: formData?.mobile_no || "",
      status: "Pending",
      visitDate: todaysDate.toISOString(),
    };
    try {
      const res = await getVisitLog(payload);
      console.log("Visit Log Response:", res);
    } catch (error) {
      console.error("Error fetching visit log:", error);
    }
  };

  const handleCheckProfile = async () => {
    const payload = {
      RBAuthKey: "RBDWAh!Q1s74e",
      user_id: "",
      mobile_no: formData?.mobile_no,
    };
    try {
      setLoading(true);
      const res = await getProfileStatus(payload);
      console.log("Profile Status Response:", res);
      setProfileData(res?.data?.data);
      setShowVerification(true);
    } catch (error) {
      console.error("Error checking profile:", error);
    }
  };

  const fetchTestListData = async () => {
    const payload = {
      RBAuthKey: "RBDWAh!Q1s74e",
      Center_ID: "",
      search_key: "",
    };
    try {
      setLoading(true);
      const res = await getTestList(payload);
      setTestList(res?.data?.data);
    } catch (error) {
      console.error("Error fetching test list:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleModalShow = () => {
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
  };

  const handleLogin = () => {
    navigate("/login");
  };

  const handleOtp = async () => {
    try {
      const payload = {
        RBAuthKey: "RBDWAh!Q1s74e",
        mobile_no: formData?.mobile_no,
      };
      const res = await getOtp(payload);
      console.log("OTP Response:", res);
      setShowVerification(false);
      setShowOtp(true);
    } catch (error) {
      console.error("Error generating OTP:", error);
      setError("Failed to generate OTP. Please try again.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    let newValue = value;

    if (name === "preferredTime") {
      const [start, end] = value.split(" - ");

      setFormData((prev) => ({
        ...prev,
        preferredTime: value,
        Rtime: start.trim(),
        APPToTime: end.trim(),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: newValue,
      }));
    }

    // ✅ Validation per field (Yup)
    if (validationSchema.fields[name]) {
      Yup.reach(validationSchema, name)
        .validate(newValue)
        .then(() => {
          setError((prev) => ({ ...prev, [name]: "" })); // clear error
        })
        .catch((err) => {
          setError((prev) => ({ ...prev, [name]: err.message })); // set error
        });
    }
  };

  const handleLocationClick = () => {
    setIsModalOpen(true);
  };

  const handleOpenReferral = () => {
    setShowReferralModal(true);
  };

  const handleLocationConfirm = (coords) => {
    setCurrentLocation({ ...coords, selected: true });
    setIsModalOpen(false);
  };

  const handleSubmitVerify = async (otp) => {
    console.log("Verifying OTP:", otp);

    try {
      if (otp.length < 4) {
        toast.error("Please enter a valid 4-digit OTP.");
        return;
      }

      const payload = {
        RBAuthKey: "RBDWAh!Q1s74e",
        user_id: formData?.mobile_no,
        OTP: otp,
        Reg_status: "1",
      };

      const res = await validateOtp(payload);
      console.log("OTP Verification Response:", res);
      if (res?.data?.status === "success") {
        toast.success("OTP verified successfully.");
        setIsOtpverified(true);
        setShowOtp(false);
        setError(null);
        setShowPatientType(true);
      } else {
        toast.error("OTP verification failed. Please try again.");
      }
    } catch (error) {
      toast.error("OTP verification failed. Please try again.");
    }
  };

  const handlePatientChange = (e) => {
    const userId = e.target.value;
    setSelectedPatient(userId);
    const selectedProfile = profileData.find(
      (profile) => profile.user_id === userId
    );

    if (selectedProfile) {
      setFormData((prev) => ({
        ...prev,
        user_id: selectedProfile.user_id || "",
        mobile_no: selectedProfile.mobile_no || "",
        PFirstName: selectedProfile.PFirstName || "",
        PLastName: selectedProfile.PLastName || "",
        email: selectedProfile.email || "",
        dateofbirth: convertToMMDDYYYY(selectedProfile.dateofbirth),
        PSex:
          selectedProfile.PSex === "M"
            ? "M"
            : selectedProfile.PSex === "F"
            ? "F"
            : "M",
        address: selectedProfile.address || "",
        landmark: selectedProfile.landmark || "",
        Zipcode: selectedProfile.Zipcode || "",
        City: selectedProfile.City || "",
        State: selectedProfile.State || "",
      }));
    }
  };

  const handleCheckAppointment = async () => {
    
    const payload = {
      RBAuthKey: "RBDWAh!Q1s74e",
      mobile_no: formData?.mobile_no,
      RDate: formatDate(formData?.preferredDate),
    };

    try {
      const res = await checkValidAppointment(payload);
      console.log("Check Appointment Response:", res);
      if (res?.data?.status === "success") {
        toast.success("Home Collection Appointment is Possible.");
        return true;
      } else {
        toast.error("Home Collection Appointment is not Possible.");
        return false;
      }
    } catch (error) {
      toast.error("Error checking appointment.");
      return false;
    }
  };

  const handleRegisteredPatient = async () => {
    const current = new Date();
    const pad = (n) => n.toString().padStart(2, "0");
    const date = `${pad(current.getDate())}-${pad(
      current.getMonth() + 1
    )}-${current.getFullYear()}`;
    console.log("Current Date:", date);
    const payload = {
      RBAuthKey: "RBDWAh!Q1s74e",
      user_id: "",
      FName: formData?.PFirstName,
      LName: formData?.PLastName,
      Email: formData?.email,
      Mobile_no: formData?.mobile_no,
      Alt_mobile_no: formData?.Alt_mobile_no,
      Address: formData?.address,
      Landmark: formData?.landmark,
      ZipCode: formData?.Zipcode,
      City: formData?.City,
      State: formData?.State,
      Reg_status: "0",
      Pat_status: "0",
      IsMobileregister: "Y",
      Registerdate: date,
      PTitle: "",
      Gender: formData?.PSex,
      Dateofbirth: formatDate(formData?.dateofbirth),
    };
    console.log("Payload for Registered Patient:", payload);
    try {
      setLoading(true);
      const res = await registeredPatient(payload);
      console.log("Registered Patient Response:", res);
      if (res?.data?.status === "success") {
        // setNewPatientId(res?.data?.data?.user_id || "");

        toast.success("Patient registered successfully.");
        return res?.data?.user_id || "";
      }
    } catch (error) {
      toast.error(error?.data?.message || "something went wrong");
    }
  };

  const handleBookHomeCollection = async (userId) => {
    const payload = {
      RBAuthKey: "RBDWAh!Q1s74e",
      user_id: userId,
      PTitle: "",
      FName: formData?.PFirstName,
      LName: formData?.PLastName,
      Mobile_no: formData?.mobile_no,
      Alt_mobile_no: formData?.Alt_mobile_no,
      Address: formData?.address,
      Landmark: formData?.landmark,
      ZipCode: formData?.Zipcode,
      City: formData?.City,
      State: formData?.State,
      Rdate: formatDate(formData?.preferredDate),
      Rtime: formData?.Rtime,
      APPToTime: formData?.APPToTime,
      longitude: currentLocation?.lng || "",
      latitude: currentLocation?.lat || "",
      ref_doctor: "",
      ref_doctorID: "",
      total_price: String(totalPrice),
      services_list: cartItems.map((item) => String(item.id)).join(","),
      PrescImage: "",
      Center_ID: "1",
      COVIDSample: "N",
      Status: "B",
      appointment_id: "0",
      CollectorNote: "",
      Channel: "W",
      BookedBy: "Patient",
      comments: "",
    };
    console.log("Payload for Book Home Collection:", payload);

    try {
      // const res = await bookHomeCollection(payload);
      // console.log("Book Home Collection Response:", res);
      // if (res?.data?.status === "success") {
      //   toast.success("Home Collection booked successfully.");
      // } else {
      //   toast.error("Failed to book Home Collection.");
      // }
    } catch (error) {
      toast.error("Error booking Home Collection.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isValid = await handleCheckAppointment();
    if (!isValid) return;
    if (patientType === "new") {
      const newUserId = await handleRegisteredPatient();
      if (!newUserId) return;
      await handleBookHomeCollection(newUserId);
    } else if (patientType === "existing") {
      await handleBookHomeCollection(formData?.user_id);
    }
  };

  const handleReset = () => {
    setFormData({
      mobile_no: "",
      PFirstName: "",
      PLastName: "",
      email: "",
      dateofbirth: "",
      PSex: "M",
      address: "",
      City: "",
      landmark: "",
      State: "",
      Zipcode: "",
      preferredDate: "",
      preferredTime: "",
    });
  };

  return (
    <div className="appointment-container">
      <h2 className="appointmentHeading">Home Collection Booking</h2>
      <form className="appointment-form" onSubmit={handleSubmit}>
        <div className="row">
          <div className="input-group" style={{ width: "40%" }}>
            <label
              htmlFor="mobile"
              // className="onlyForMobileLabel"
            >
              Mobile Number
              <span style={{ color: "red" }}>*</span>
            </label>
            <input
              type="number"
              id="mobile"
              name="mobile_no"
              placeholder="Mobile"
              value={formData?.mobile_no}
              autoComplete="off"
              onChange={handleChange}
              onPaste={(e) => e.preventDefault()}
              onFocus={(e) => {
                if (!isOtpVerified && formData?.mobile_no?.length === 10) {
                  handleCheckProfile(); 
                }
              }}
            />
            {error?.mobile_no && (
              <span className="error-text">{error.mobile_no}</span>
            )}
          </div>

          {showPatientType && (
            <div className="input-group " style={{ width: "50%" }}>
              <label>Patient Type</label>
              <div style={{ display: "flex", gap: "1em", marginTop: 4 }}>
                <label>
                  <input
                    type="radio"
                    name="patientType"
                    value="existing"
                    checked={patientType === "existing"}
                    onChange={() => {
                      setPatientType("existing");
                    }}
                  />{" "}
                  Existing
                </label>
                <label>
                  <input
                    type="radio"
                    name="patientType"
                    value="new"
                    checked={patientType === "new"}
                    onChange={() => {
                      setPatientType("new");
                      setSelectedPatient("");
                      setFormData((prev) => ({
                        ...prev,
                        PFirstName: "",
                        PLastName: "",
                        email: "",
                        dateofbirth: "",
                        PSex: "male",
                        address: "",
                        City: "",
                        landmark: "",
                        Zipcode: "",
                        preferredDate: "",
                        preferredTime: "",
                      }));
                    }}
                  />{" "}
                  New
                </label>
              </div>
            </div>
          )}

          {patientType === "existing" && profileData.length > 0 && (
            <div className="input-group halfSection" style={{ width: "40%" }}>
              <label
                htmlFor="mobile"
                // className="onlyForMobileLabel"
              >
                Patient Name
              </label>
              <select value={selectedPatient} onChange={handlePatientChange}>
                <option value="">-- Select Patient Name --</option>
                {profileData.map((profile) => (
                  <option key={profile.user_id} value={profile.user_id}>
                    {`${profile.PFirstName} ${profile.PLastName}`}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
        <div className="row">
          <div className="input-group ">
            <label
              htmlFor="fullName"
              // className="onlyForMobileLabel"
            >
              Full Name
              <span style={{ color: "red" }}>*</span>
            </label>
            <input
              type="text"
              id="fullName"
              name="PFirstName"
              placeholder="Full Name"
              value={formData.PFirstName}
              onChange={handleChange}
              readOnly={patientType === "existing" && selectedPatient}
            />
            {error?.PFirstName && (
              <span className="error-text">{error.PFirstName}</span>
            )}
          </div>
          <div className="input-group ">
            <label
              htmlFor="lastName"
              // className="onlyForMobileLabel"
            >
              Last Name
              <span style={{ color: "red" }}>*</span>
            </label>
            <input
              type="text"
              id="lastName"
              name="PLastName"
              placeholder="Last Name"
              value={formData.PLastName}
              onChange={handleChange}
              readOnly={patientType === "existing" && selectedPatient}
            />
            {error?.PLastName && (
              <span className="error-text">{error.PLastName}</span>
            )}
          </div>
          <div className="input-group">
            <label>
              Gender
              <span style={{ color: "red" }}>*</span>
            </label>
            <div className="genderOptions">
              {[
                { label: "Male", value: "M" },
                { label: "Female", value: "F" },
              ].map((g) => (
                <label key={g.value}>
                  <input
                    type="radio"
                    name="PSex"
                    value={g.value}
                    checked={formData.PSex === g.value}
                    onChange={handleChange}
                  />{" "}
                  {g.label}
                </label>
              ))}
              <span className="error-text">{error?.PSex}</span>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="input-group">
            <label
              htmlFor="text"
              // className="onlyForMobileLabel"
            >
              Date of Birth
              <span style={{ color: "red" }}>*</span>
            </label>
            {/* <input */}
            <DatePicker
              selected={formData.dateofbirth}
              name="dateofbirth"
              id="dob"
              readOnly={patientType === "existing" && selectedPatient}
              placeholderText="Date of Birth"
              onChange={(date) => {
                setFormData((prev) => ({
                  ...prev,
                  dateofbirth: date ? date.toISOString().split("T")[0] : "",
                }));
              }}
              maxDate={new Date()}
              className="custom-input"
            />
            {error?.dateofbirth && (
              <span className="error-text">{error.dateofbirth}</span>
            )}
          </div>

          <div className="input-group">
            <label
              htmlFor="email"
              // className="onlyForMobileLabel"
            >
              Email
              <span style={{ color: "red" }}>*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Mail-Id"
              value={formData.email}
              onChange={handleChange}
            />
            {error?.email && <span className="error-text">{error.email}</span>}
          </div>

          <div className="input-group">
            <label
              htmlFor="email"
              // className="onlyForMobileLabel"
            >
              Alternative No(optional)
            </label>
            <input
              type="text"
              id="altPhone"
              name="altPhone"
              placeholder="Alternative Phone No"
              value={formData.altPhone}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="row">
          <div className="input-group halfSection" style={{ width: "60%" }}>
            <label
              htmlFor="address"
              // className="onlyForMobileLabel"
            >
              Address
              <span style={{ color: "red" }}>*</span>
            </label>
            <input
              type="text"
              id="address"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
            />
            {error?.address && (
              <span className="error-text">{error.address}</span>
            )}
          </div>
          <div className="input-group" style={{ width: "40%" }}>
            <label
              htmlFor="landmark"
              // className="onlyForMobileLabel"
            >
              Landmark(optional)
            </label>
            <input
              type="text"
              id="landmark"
              name="landmark"
              placeholder="Landmark"
              value={formData.landmark}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="row">
          <div className="input-group">
            <label
              htmlFor="state"
              // className="onlyForMobileLabel"
            >
              State
            </label>
            <input
              type="text"
              id="state"
              name="State"
              value={formData.State}
              readOnly
            />
          </div>
          <div className="input-group">
            <label
              htmlFor="city"
              // className="onlyForMobileLabel"
            >
              City
              <span style={{ color: "red" }}>*</span>
            </label>
            <select
              id="city"
              name="City"
              value={formData.City}
              onChange={handleChange}
            >
              <option value="">-- Select City --</option>
              {["Kolkata", "Howrah"].map((City) => (
                <option key={City} value={City}>
                  {City}
                </option>
              ))}
            </select>
            {error?.City && <span className="error-text">{error.City}</span>}
          </div>

          <div className="input-group">
            <label
              htmlFor="pincode"
              // className="onlyForMobileLabel"
            >
              Pincode
              <span style={{ color: "red" }}>*</span>
            </label>
            <input
              type="text"
              id="pincode"
              name="Zipcode"
              placeholder="Pin Code"
              value={formData.Zipcode}
              onChange={handleChange}
            />
            {error?.Zipcode && (
              <span className="error-text">{error.Zipcode}</span>
            )}
          </div>
        </div>

        <div className="row halfSection"></div>

        <div className="row halfSection">
          {/* <div className="btnLocation halfSection"> */}
          <div className="input-group">
            <button
              className="rbdButton"
              type="button"
              onClick={handleLocationClick}
            >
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
          <div className="input-group">
            <label
              htmlFor="prescriptionUpload"
              className="rbdButton"
              style={{ cursor: "pointer", textAlign: "center" }}
            >
              <span>
                <MdOutlineAttachFile /> Upload Prescription
              </span>
            </label>

            <input
              type="file"
              id="prescriptionUpload"
              name="prescription"
              accept=".pdf,.jpg,.jpeg,.png"
              style={{ display: "none" }}
              onChange={handlePrescriptionChange}
            />

            {error?.prescription && (
              <span className="error-text">{error.prescription}</span>
            )}

            {formData.prescription && !error.prescription && (
              <span style={{ marginLeft: "10px", color: "green" }}>
                {formData.prescription.name}
              </span>
            )}
          </div>
          <div className="input-group">
            <button
            type="button"
            className="rbdButton"
            onClick={handleOpenReferral}
          >
            Choose Referral Doctor
          </button>

          </div>
        </div>

        {/* <div className="row halfSection">
          <button
            type="button"
            className="rbdButton"
            onClick={handleOpenReferral}
          >
            Choose Referral Doctor
          </button>
        </div> */}

        <div className="row">
          <div className="input-group">
            <label
              htmlFor="preferredDate"
              // className="onlyForMobileLabel"
            >
              Appointment Date
            </label>
            <input
              type="date"
              id="preferredDate"
              name="preferredDate"
              value={formData.preferredDate ? formData.preferredDate : ""}
              placeholder="Appointment Date"
              onChange={handleChange}
              min={new Date().toISOString().split("T")[0]}
              max={(() => {
                const today = new Date();
                const future = new Date();
                future.setDate(today.getDate() + 15);
                return future.toISOString().split("T")[0];
              })()}
            />
          </div>

          <div className="input-group">
            <label htmlFor="rawTime">Appointment Time</label>

            <select
              id="preferredTime"
              name="preferredTime"
              value={formData.preferredTime}
              onChange={handleChange}
            >
              <option value="">-- Select Time Slot --</option>
              {timeList.map((timeSlot) => (
                <option value={timeSlot}>{timeSlot}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="lowerSectionButton halfSection">
          <button className="rbdButton" type="submit">
            <span className="btn-text">Submit</span>
          </button>
          <button
            className="rbdButton reset-Btn"
            type="button"
            onClick={handleReset}
          >
            <span className="btn-text">Reset</span>
          </button>
        </div>
      </form>

      <img className="doctor-img" src={img} alt="Doctor" />
      {cartItems?.length > 0 && (
        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
          <p>selected Test : {cartItems.length}</p>
          <p>
            Total Price : ₹
            {cartItems.reduce(
              (sum, item) => sum + (Number(item.price) || 0),
              0
            )}
          </p>
          <Button onClick={handleModalShow}>Update</Button>
        </div>
      )}
      {showModal && (
        <HomeCollectionUpdate
          onClose={handleModalClose}
          testList={testList}
          setTestList={setTestList}
          setToggle={setToggle}
        />
      )}
      {showVerification && profileData?.length > 0 && (
        <VerificationProfile
          onClose={() => setShowVerification(false)}
          onOtp={handleOtp}
          onLogin={handleLogin}
        />
      )}
      {showOtp && (
        <OtpValidate
          onClose={() => setShowOtp(false)}
          onVerify={handleSubmitVerify}
          // onResend={handleResend}
        />
      )}

      {showReferralModal && (
        <ReferralDoctorModal
          onClose={() => setShowReferralModal(false)}
          onChange={handleFindReferralDoctor}
          referralDoctorList={referralDoctorList}
          referralDoctor={referralDoctor}
        />
      )}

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
}
