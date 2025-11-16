import React, { useState } from "react";
import {
  Box,
  Button,
  Stepper,
  Step,
  StepLabel,
  Typography,
  Paper,
} from "@mui/material";

import AddressForm from "./AddressForm";
import AppoinmentBookingInfo from "./AppoinmentBookingInfo";
import { ProfileForm } from "./ProfileForm";
import {
  bookHomeCollection,
  checkValidAppointment,
  registeredPatient,
} from "../../api/api";
import { formatDate } from "../../utils/helper";
import toast from "react-hot-toast";
import { useCart } from "../../Contexts/Cart.contexts";
import { getUserData, getUserMobile } from "../../utils/auth";

const steps = [
  "Basic Information",
  "Address Information",
  "Booking Information",
];

export default function HomeAppoinmentForm() {
  const isLoggedin = Boolean(getUserData());
  const mobileNo = getUserMobile();
  const [activeStep, setActiveStep] = useState(0);
  const [formValid, setFormValid] = useState(false);
  const [patientType, setPatientType] = useState("");
  const [loading, setLoading] = useState(false);
  const [showOtp, setShowOtp] = useState(false);

  const [isOtpVerified, setIsOtpverified] = useState(false);

  const [showPatientType, setShowPatientType] = useState(isLoggedin);
  const [selectedPatient, setSelectedPatient] = useState("");
  const [showVerification, setShowVerification] = useState(!isLoggedin);
  const [profileData, setProfileData] = useState([]);
  const { cartItems } = useCart();
  const [formData, setFormData] = useState({
    user_id: "",
    mobile_no: isLoggedin ? mobileNo : '',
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
    latitude: "",
    longitude: "",
    ref_doctorID: "",
    ref_doctor: "",
  });

  const goToProfileForm = () => setActiveStep(0);
  const goToAddressForm = () => setActiveStep(1);
  const handleNext = () => {
    // clear previous step's validation state so the next step starts disabled
    setFormValid(false);
    setActiveStep((prev) => prev + 1);
  };
  const handleBack = () => setActiveStep((prev) => prev - 1);
  const handleReset = () => setActiveStep(0);
  const totalPrice = String(
    cartItems.reduce((sum, item) => sum + (Number(item.price) || 0), 0)
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const StepComponents = [
    <ProfileForm
      formData={formData}
      setFormData={setFormData}
      onNext={handleNext}
      setFormValid={setFormValid}
      setPatientType={setPatientType}
      patientType={patientType}
      showVerification={showVerification}
      setShowVerification={setShowVerification}
      showOtp={showOtp}
      setShowOtp={setShowOtp}
      selectedPatient={selectedPatient}
      setSelectedPatient={setSelectedPatient}
      isOtpVerified={isOtpVerified}
      setIsOtpverified={setIsOtpverified}
      showPatientType={showPatientType}
      setShowPatientType={setShowPatientType}
      profileData={profileData}
      setProfileData={setProfileData}
    />,
    <AddressForm
      formData={formData}
      setFormData={setFormData}
      onNext={handleNext}
      setFormValid={setFormValid}
      onEditProfile={goToProfileForm}
    />,
    <AppoinmentBookingInfo
      formData={formData}
      setFormData={setFormData}
      onNext={handleNext}
      setFormValid={setFormValid}
      onEditProfile={goToProfileForm}
      onEditAddress={goToAddressForm}
    />,
  ];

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
      longitude: formData?.longitude || "",
      latitude: formData?.latitude || "",
      ref_doctor: formData?.ref_doctor || "",
      ref_doctorID: formData?.ref_doctorID || "",
      total_price: String(totalPrice),
      services_list: cartItems.map((item) => String(item.id)).join(",") || [],
      PrescImage: formData?.prescription || "",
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
      setLoading(true);
      const res = await bookHomeCollection(payload);
      console.log("Book Home Collection Response:", res);
      if (res?.data?.status === "success") {
        toast.success("Home Collection booked successfully.");
      } else {
        toast.error("Failed to book Home Collection.");
      }
    } catch (error) {
      toast.error("Error booking Home Collection.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isValid = await handleCheckAppointment();
    if (!isValid) {
      return;
    }
    if (patientType === "new") {
      const newUserId = await handleRegisteredPatient();
      if (!newUserId) return;
      await handleBookHomeCollection(newUserId);
    } else if (patientType === "existing") {
      await handleBookHomeCollection(formData?.user_id);
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        mt: 2,
      }}
    >
      <Paper
        elevation={4}
        sx={{
          width: "100%",
          mx: 2,
          //   maxWidth: 700,
          p: 4,
          borderRadius: 3,
          backgroundColor: "#f4f9fc",
        }}
      >
        {/* Stepper */}
        <Stepper
          activeStep={activeStep}
          alternativeLabel
          sx={{
            mb: 4,
            "& .MuiStepIcon-root.Mui-active": { color: "#20b2aa" }, // sea green
            "& .MuiStepIcon-root.Mui-completed": { color: "#20b2aa" },
            "& .MuiStepLabel-label.Mui-active": {
              fontWeight: "bold",
              color: "#00796b",
            },
          }}
        >
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {/* Step Content */}
        <Box sx={{ minHeight: 250 }}>
          {activeStep === steps.length ? (
            <Typography align="center" variant="h6">
              🎉 All steps completed!
            </Typography>
          ) : (
            StepComponents[activeStep]
          )}
        </Box>

        {/* Buttons */}
        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 4 }}>
          {/* <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            variant="outlined"
            sx={{
              borderColor: "#20b2aa",
              color: "#20b2aa",
              "&:hover": { borderColor: "#1e9d93", backgroundColor: "#e6f9f8" },
            }}
          >
            Back
          </Button> */}
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            variant="outlined"
            sx={{
              px: 4,
              py: 1.2,
              fontSize: "1rem",
              borderWidth: 2,
              borderColor: "#20b2aa",
              color: "#20b2aa",
              borderRadius: "10px",
              textTransform: "none",
              "&:hover": {
                borderColor: "#1e9d93",
                backgroundColor: "#e6f9f8",
              },
            }}
          >
            Back
          </Button>
          {activeStep === steps.length ? (
            <Button
              onClick={handleReset}
              variant="contained"
              sx={{
                backgroundColor: "#20b2aa",
                "&:hover": { backgroundColor: "#1e9d93" },
              }}
            >
              Reset
            </Button>
          ) : (
            // <Button
            //   onClick={
            //     activeStep === steps.length - 1 ? handleSubmit : handleNext
            //   }
            //   variant="contained"
            //   disabled={!formValid}
            //   sx={{
            //     backgroundColor: formValid ? "#20b2aa" : "#9e9e9e",
            //     "&:hover": formValid ? { backgroundColor: "#1e9d93" } : {},
            //   }}
            // >
            //   {activeStep === steps.length - 1 ? "Submit" : "Next"}
            // </Button>
            <Button
              onClick={
                activeStep === steps.length - 1 ? handleSubmit : handleNext
              }
              variant="contained"
              disabled={!formValid}
              sx={{
                px: 4, // increase horizontal padding for larger button
                py: 1.3, // increase vertical padding
                fontSize: "1rem",
                borderRadius: 2,
                backgroundColor: "#20b2aa",
                color: "#fff",
                "&:hover": {
                  backgroundColor: formValid ? "#1e9d93" : "#20b2aa",
                },
                "&.Mui-disabled": {
                  backgroundColor: "#20b2aa", // same color when disabled
                  color: "#fff",
                  opacity: 0.6,
                  cursor: "not-allowed",
                  pointerEvents: "auto", // ensures hover works even when disabled
                  "&:hover": {
                    backgroundColor: "#20b2aa",
                    cursor: "not-allowed",
                  },
                },
              }}
            >
              {activeStep === steps.length - 1 ? "Submit" : "Next"}
            </Button>
          )}
        </Box>
      </Paper>
    </Box>
  );
}
