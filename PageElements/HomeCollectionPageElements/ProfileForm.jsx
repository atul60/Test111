import React, { useEffect, useState } from "react";
import "./HomeCollectionCss/Profileform.css";
import manImg from "../../Assets/man.png";
import homeImg from "../../Assets/website png.png";
import { useFormik } from "formik";
import * as Yup from "yup";
import VerificationProfile from "./VerificationProfile";
import { getOtp, getProfileStatus, validateOtp } from "../../api/api";
import CustomLoader from "../../common/loader/CustomLoader";
import { useNavigate } from "react-router-dom";
import OtpValidate from "./OtpValidate";
import toast from "react-hot-toast";
import { convertToMMDDYYYY, formatDate } from "../../utils/helper";
import { getUserData, getUserMobile } from "../../utils/auth";

// const validationSchema = Yup.object({
//   mobile_no: Yup.string()
//     .required("Mobile number is required")
//     .matches(/^[0-9]{10}$/, "Must be 10 digits"),
//   PFirstName: Yup.string().required("First name is required"),
//   PLastName: Yup.string().required("Last name is required"),
//   email: Yup.string().email("Invalid email"),
//   dateofbirth: Yup.string().required("Date of birth is required"),
// });

export const ProfileForm = ({
  formData,
  setFormData,
  onNext,
  setFormValid,
  patientType,
  setPatientType,
  setIsOtpverified,
  isOtpVerified,
  selectedPatient,
  setSelectedPatient,
  setShowOtp,
  showOtp,
  setShowVerification,
  showVerification,
  showPatientType,
  setShowPatientType,
  profileData,
  setProfileData,
}) => {
  //   const [showVerification, setShowVerification] = useState(true);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const isLoggedin = Boolean(getUserData());
  const mobileData = getUserMobile();
  const formik = useFormik({
    initialValues: {
      mobile_no: formData.mobile_no || "",
      PFirstName: formData.PFirstName || "",
      PLastName: formData.PLastName || "",
      dateofbirth: formatDate(formData.dateofbirth) || "",
      PSex: formData.PSex || "",
      email: formData.email || "",
    },

    enableReinitialize: true,

    validationSchema: Yup.object({
      mobile_no: Yup.string()
        .required("Mobile number is required")
        .matches(/^[0-9]{10}$/, "Must be 10 digits"),
      PFirstName: Yup.string().required("First name is required"),
      PLastName: Yup.string().required("Last name is required"),
      dateofbirth: Yup.string().required("Date of birth is required"),
      PSex: Yup.string().required("Gender is required"),
      email: Yup.string()
        .email("Invalid email format")
        .nullable()
        .notRequired(),
    }),

    onSubmit: (values) => {
      setFormData((prev) => ({ ...prev, ...values }));
    },
  });

  // ✅ Always keep parent form valid state in sync with Formik validation
  useEffect(() => {
    const checkValidity = async () => {
      const errors = await formik.validateForm();
      const isValid = Object.keys(errors).length === 0;
      setFormValid(isValid);
    };
    checkValidity();
  }, [formik.values, setFormValid]);

  // ✅ Handle field changes
  const handleChange = (e) => {
    formik.handleChange(e);
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // ✅ Auto-reset form when patient type changes
  useEffect(() => {
    formik.resetForm({
      values: {
        mobile_no: "",
        PFirstName: "",
        PLastName: "",
        dateofbirth: "",
        PSex: "",
        email: "",
      },
    });
  }, [patientType]);


  useEffect(() => {
    if (
      !isOtpVerified &&
      formik.values.mobile_no.length === 10 &&
      profileData.length === 0
    ) {
      handleCheckProfile();
    }
  }, []);

  useEffect(() => {
    if (
      !isOtpVerified &&
      (formik.values.mobile_no || "").toString().length === 10
    ) {
      console.log("Mobile number is valid:", formik.values.mobile_no);
      handleCheckProfile();
    }
  }, [formik.values.mobile_no, isOtpVerified]);

  const handleCheckProfile = async () => {
    const payload = {
      RBAuthKey: "RBDWAh!Q1s74e",
      user_id: "",
      mobile_no: formik.values.mobile_no.toString(),
    };
    try {
      setLoading(true);
      const res = await getProfileStatus(payload);
      console.log("Profile Status Response:", res);
      setProfileData(res?.data?.data);
      // setShowVerification(true);
    } catch (error) {
      console.error("Error checking profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = () => {
    navigate("/login");
  };

  const handleOtp = async () => {
    try {
      const payload = {
        RBAuthKey: "RBDWAh!Q1s74e",
        mobile_no: formik.values.mobile_no.toString(),
      };
      const res = await getOtp(payload);
      console.log("OTP Response:", res);
      setShowVerification(false);
      setShowOtp(true);
    } catch (error) {
      console.error("Error generating OTP:", error);
      toast.error("Failed to generate OTP. Please try again.");
    } finally {
      setLoading(false);
    }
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
        user_id: formik.values.mobile_no.toString(),
        OTP: otp,
        Reg_status: "1",
      };

      const res = await validateOtp(payload);
      console.log("OTP Verification Response:", res);
      if (res?.data?.status === "success") {
        toast.success("OTP verified successfully.");
        setIsOtpverified(true);
        setShowOtp(false);
        setShowVerification(false);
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
      (profile) => profile.user_id.toString() === userId
    );

    if (selectedProfile) {
      // Update Formik values directly
      formik.setValues({
        ...formik.values,
        user_id: selectedProfile.user_id || "",
        mobile_no: selectedProfile.mobile_no || "",
        PFirstName: selectedProfile.PFirstName || "",
        PLastName: selectedProfile.PLastName || "",
        email: selectedProfile.email || "",
        dateofbirth: formatDate(selectedProfile.dateofbirth) || "",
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
        altPhone: selectedProfile.altPhone || "",
      });

      // Sync with parent formData state as well
      setFormData((prev) => ({
        ...prev,
        user_id: selectedProfile.user_id || "",
        mobile_no: selectedProfile.mobile_no || "",
        PFirstName: selectedProfile.PFirstName || "",
        PLastName: selectedProfile.PLastName || "",
        email: selectedProfile.email || "",
        dateofbirth: selectedProfile.dateofbirth || "",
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
        altPhone: selectedProfile.altPhone || "",
      }));
      // re-validate after populating values
      formik.validateForm().then(() => {
        setFormValid(!!formik.isValid);
      });
    }
  };

  return (
    <>
      {/* {loading ? (
        <CustomLoader />
      ) : ( */}
      <div className="profile-form-main">
        {/* LEFT: FORM */}
        <div className="profile-form-container">
          <h2 className="form-heading">Patient Basic Information</h2>

          {/* Row 1 */}
          <div className="profile-form-row">
            <div className="profile-form-group">
              <label>
                Mobile Number<span>*</span>
              </label>
              <input
                type="number"
                name="mobile_no"
                disabled={isLoggedin || isOtpVerified}
                value={isLoggedin ? mobileData : formik.values.mobile_no}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                onPaste={(e) => e.preventDefault()}
                placeholder="Enter mobile number"
                autoComplete="off"
                onFocus={(e) => {
                  if (
                    !isOtpVerified &&
                    formik?.values?.mobile_no?.length === 10
                  ) {
                    handleCheckProfile();
                  }
                }}
              />
              {formik.touched.mobile_no && formik.errors.mobile_no && (
                <span className="error-text">{formik.errors.mobile_no}</span>
              )}
            </div>

            {showPatientType && (
              <div className="profile-form-group">
                <label>
                  Select Patient Type<span>*</span>
                </label>
                <div className="radio-group">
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
                        const emptyValues = {
                          mobile_no: formik.values.mobile_no, // keep the mobile number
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
                        };

                        // reset formik
                        formik.resetForm({ values: emptyValues });

                        // reset parent formData
                        setFormData((prev) => ({
                          ...prev,
                          ...emptyValues,
                        }));
                      }}
                    />{" "}
                    New
                  </label>
                </div>
              </div>
            )}

            {patientType === "existing" && profileData.length > 0 && (
              <div className="profile-form-group wide-select">
                <label>
                  Select Patient<span>*</span>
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

          {/* Row 2 */}
          <div className="profile-form-row">
            <div className="profile-form-group">
              <label>
                First Name<span>*</span>
              </label>
              <input
                type="text"
                name="PFirstName"
                placeholder="Enter first name"
                value={formik.values.PFirstName}
                disabled={isOtpVerified}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                autoComplete="off"
              />
              {formik.touched.PFirstName && formik.errors.PFirstName && (
                <span className="error-text">{formik.errors.PFirstName}</span>
              )}
            </div>

            <div className="profile-form-group">
              <label>
                Last Name<span>*</span>
              </label>
              <input
                type="text"
                disabled={isOtpVerified}
                name="PLastName"
                placeholder="Enter last name"
                value={formik.values.PLastName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.PLastName && formik.errors.PLastName && (
                <span className="error-text">{formik.errors.PLastName}</span>
              )}
            </div>
          </div>

          {/* Row 3 */}
          <div className="profile-form-row">
            <div className="profile-form-group">
              <label>
                Gender<span>*</span>
              </label>
              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    name="PSex"
                    value="M"
                    checked={formik.values.PSex === "M"}
                    onChange={formik.handleChange}
                    disabled={isOtpVerified}
                  />{" "}
                  Male
                </label>
                <label>
                  <input
                    type="radio"
                    name="PSex"
                    value="F"
                    disabled={isOtpVerified}
                    checked={formik.values.PSex === "F"}
                    onChange={formik.handleChange}
                  />{" "}
                  Female
                </label>
              </div>
            </div>

            <div className="profile-form-group">
              <label>
                Date of Birth<span>*</span>
              </label>
              <input
                type="date"
                name="dateofbirth"
                value={(formik.values.dateofbirth)}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                max={new Date().toISOString().split("T")[0]}
              />
              {formik.touched.dateofbirth && formik.errors.dateofbirth && (
                <span className="error-text">{formik.errors.dateofbirth}</span>
              )}
            </div>
          </div>

          {/* Row 4 */}
          <div className="profile-form-row">
            <div className="profile-form-group">
              <label>Email (optional)</label>
              <input
                type="email"
                name="email"
                placeholder="Enter email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.email && formik.errors.email && (
                <span className="error-text">{formik.errors.email}</span>
              )}
            </div>

            <div className="profile-form-group">
              <label>Alternative No (optional)</label>
              <input
                type="tel"
                maxLength={10}
                name="altPhone"
                placeholder="Enter alternative number"
                value={formik.values.altPhone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>
          </div>
        </div>

        {/* RIGHT: PHOTO */}
        <div className="profile-photo-section">
          <img src={homeImg} alt="Profile" className="attached-profile-photo" style={{height: '540px', width: '500px'}}/>
        </div>
        {/* <div className="profile-photo-section">
          <img src={manImg} alt="Profile" className="attached-profile-photo" />
        </div> */}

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
      </div>
    </>
  );
};
