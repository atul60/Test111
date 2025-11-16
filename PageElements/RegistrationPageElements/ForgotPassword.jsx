import { useState } from 'react';
import './ForgotPassword.css'
import { Box, Stack, TextField, Button } from "@mui/material";
import { generateOTP, validateOTP, ChangePwd } from '../../api/api'
import toast from 'react-hot-toast'

export default function ForgotPassword() {
    const [loading, setLoading] = useState(false);
    const [verifyOTP, setVerifyOTP] = useState(false);
    const [changePassword, setChangePassword] = useState(false);
    const [mobileNumber, setMobileNumber] = useState(""); // Store mobile number
    const [userId, setUserId] = useState(""); // Store user_id from OTP response

    // Step 1: Send OTP Payload
    const [sendOtpPayload, setSendOtpPayload] = useState({
        RBAuthKey: "RBDWAh!Q1s74e",
        mobile_no: "",
    });
    console.log("sendOtpPayload==>",sendOtpPayload);
    

    // Step 2: Verify OTP Payload
    const [verifyOtpPayload, setVerifyOtpPayload] = useState({
        OTP: ""
    });
    console.log("verifyOtpPayload==>",verifyOtpPayload);
    

    // Step 3: Change Password Payload
    const [changePasswordPayload, setChangePasswordPayload] = useState({
        Password: "",
        confirmPassword: ""
    });
                console.log("changePasswordPayload==>",changePasswordPayload);
                
    // ==================== STEP 1: SEND OTP ====================
    const handleSendOtpSubmit = (e) => {
        e.preventDefault();
        
        // Validation
        if (sendOtpPayload.mobile_no.length !== 10) {
            toast.error("Please enter a valid 10-digit mobile number");
            return;
        }
        
        CallGenerateOtp();
    }

    const handleSendOtpChange = (e) => {
        if (e.target.name === "mobile_no") {
            e.target.value = e.target.value.replace(/\D/g, "");
        }
        setSendOtpPayload({ ...sendOtpPayload, [e.target.name]: e.target.value });
    }

    const CallGenerateOtp = async () => {
        try {
            setLoading(true);

            const res = await generateOTP(sendOtpPayload);

            console.log("Generate OTP Response:", res?.data);

            if (res?.data?.status?.toLowerCase() === "success") {
                const successMessage = res?.data?.message || "OTP sent successfully";
                toast.success(successMessage);
                
                // Store mobile number and user_id for next steps
                setMobileNumber(sendOtpPayload.mobile_no);
                
                // Store user_id if provided in response
                if (res?.data?.user_id) {
                    setUserId(res.data.user_id);
                } else if (res?.data?.data?.user_id) {
                    setUserId(res.data.data.user_id);
                }
                
                // Move to OTP verification step
                setVerifyOTP(true);
            } else {
                const errorMessage = res?.data?.message || "Failed to send OTP. Please try again.";
                toast.error(errorMessage);
            }
        } catch (err) {
            console.error("Error sending OTP:", err);
            const errorMsg = err?.response?.data?.message || "Server error. Please try again later.";
            toast.error(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    // ==================== STEP 2: VERIFY OTP ====================
    const handleOtpSubmit = (e) => {
        e.preventDefault();
        
        // Validation
        if (!verifyOtpPayload.OTP || verifyOtpPayload.OTP.length < 4) {
            toast.error("Please enter a valid OTP");
            return;
        }
        
        
        CallValidateOTP();
    }

    const handleOtpChange = (e) => {
        if (e.target.name === "OTP") {
            e.target.value = e.target.value.replace(/\D/g, "");
        }
        setVerifyOtpPayload({ ...verifyOtpPayload, [e.target.name]: e.target.value });
    }

    const CallValidateOTP = async () => {
        try {
            setLoading(true);

            // Construct payload based on what the API expects
            const payload = {
                RBAuthKey: "RBDWAh!Q1s74e",
                user_id: userId || mobileNumber, // Use stored user_id or mobile number as fallback
                OTP: verifyOtpPayload.OTP,
                Reg_status: "1"
            };

            console.log("Validate OTP Payload:", payload);

            const res = await validateOTP(payload);

            console.log("Validate OTP Response:", res?.data);

            if (res?.data?.status?.toLowerCase() === "success") {
                const successMessage = res?.data?.message || "OTP verified successfully";
                toast.success(successMessage);
                
                // Move to change password step
                setVerifyOTP(false);
                setChangePassword(true);
            } else {
                const errorMessage = res?.data?.message || "Invalid OTP. Please try again.";
                toast.error(errorMessage);
            }
        } catch (err) {
            console.error("Error verifying OTP:", err);
            const errorMsg = err?.response?.data?.message || "Failed to verify OTP. Please try again.";
            toast.error(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    const handleBackToMobile = () => {
        setVerifyOTP(false);
        setSendOtpPayload({ RBAuthKey: "RBDWAh!Q1s74e", mobile_no: "" });
        setVerifyOtpPayload({ OTP: "" });
    }

    // ==================== STEP 3: CHANGE PASSWORD ====================
    const handlePasswordSubmit = (e) => {
        e.preventDefault();
        
        // Validate passwords
        if (!changePasswordPayload.Password || changePasswordPayload.Password.trim() === "") {
            toast.error("Password cannot be empty");
            return;
        }

        if (changePasswordPayload.Password.length < 6) {
            toast.error("Password must be at least 6 characters long");
            return;
        }

        if (changePasswordPayload.Password !== changePasswordPayload.confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        CallChangePwd();
    }

    const handlePasswordChange = (e) => {
        setChangePasswordPayload({ ...changePasswordPayload, [e.target.name]: e.target.value });
    }

    const CallChangePwd = async () => {
        try {
            setLoading(true);

            // Prepare payload with mobile number
            const payload = {
                RBAuthKey: "RBDWAh!Q1s74e",
                Mobile_No: mobileNumber, // Use stored mobile number
                Pat_status: "1",
                Password: changePasswordPayload.Password
            };

            console.log("Change Password Payload:", payload);

            const res = await ChangePwd(payload);

            console.log("Change Password Response:", res?.data);

            if (res?.data?.status?.toLowerCase() === "success") {
                const successMessage = res?.data?.message || "Password changed successfully";
                toast.success(successMessage);
                
                // Reset all states after 2 seconds
                setTimeout(() => {
                    resetAllStates();
                    // Optionally redirect to login
                    // window.location.href = "/login";
                }, 2000);
            } else {
                const errorMessage = res?.data?.message || "Failed to change password. Please try again.";
                toast.error(errorMessage);
            }
        } catch (err) {
            console.error("Error changing password:", err);
            const errorMsg = err?.response?.data?.message || "Server error. Please try again later.";
            toast.error(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    const resetAllStates = () => {
        setVerifyOTP(false);
        setChangePassword(false);
        setMobileNumber("");
        setUserId("");
        setSendOtpPayload({ RBAuthKey: "RBDWAh!Q1s74e", mobile_no: "" });
        setVerifyOtpPayload({ OTP: "" });
        setChangePasswordPayload({ Password: "", confirmPassword: "" });
    }

    return (
        <>
            <div className="DeletionContentWrapper">
                <div className="DeletionCard">
                    <div className="formSection">

                        {/* STEP 1: Send OTP Form */}
                        {!verifyOTP && !changePassword && (
                            <Box component="form" onSubmit={handleSendOtpSubmit}
                                sx={{ maxWidth: 800, margin: '0 auto' }}>
                                <h1 className="account-deletion-title">Forgot Password</h1>
                                <p style={{ textAlign: "center", marginBottom: "20px", color: "#666" }}>
                                    Enter your mobile number to receive OTP
                                </p>

                                <Stack direction="column" spacing={1.5}>
                                    <TextField
                                        label="Mobile Number"
                                        name="mobile_no"
                                        type="tel"
                                        inputProps={{
                                            maxLength: 10,
                                            inputMode: "numeric",
                                            pattern: "[0-9]*"
                                        }}
                                        value={sendOtpPayload.mobile_no}
                                        onChange={handleSendOtpChange}
                                        fullWidth
                                        required
                                        size="small"
                                        placeholder="Enter 10-digit mobile number"
                                    />
                                    <Button
                                        type="submit"
                                        variant="contained"
                                        size="medium"
                                        disabled={loading || sendOtpPayload.mobile_no.length !== 10}
                                        sx={{
                                            mt: 1,
                                            borderRadius: 1.5,
                                            textTransform: "none",
                                            fontWeight: 600,
                                            py: 0.8
                                        }}
                                    >
                                        {loading ? "Sending OTP..." : "Send OTP"}
                                    </Button>
                                </Stack>
                            </Box>
                        )}

                        {/* STEP 2: Verify OTP Form */}
                        {verifyOTP && !changePassword && (
                            <Box component="form" onSubmit={handleOtpSubmit} sx={{ maxWidth: 800, margin: "0 auto" }}>
                                <h1 className="account-deletion-title">Verify OTP</h1>
                                <p style={{ textAlign: "center", marginBottom: "20px", color: "#666" }}>
                                    OTP has been sent to <strong>{mobileNumber}</strong>
                                </p>

                                <Stack direction="column" spacing={1.5}>
                                    <TextField
                                        label="Enter OTP"
                                        name="OTP"
                                        type="tel"
                                        inputProps={{
                                            maxLength: 6,
                                            inputMode: "numeric",
                                            pattern: "[0-9]*",
                                        }}
                                        value={verifyOtpPayload.OTP}
                                        onChange={handleOtpChange}
                                        fullWidth
                                        required
                                        size="small"
                                        placeholder="Enter 6-digit OTP"
                                        autoFocus
                                    />
                                    <Button
                                        type="submit"
                                        variant="contained"
                                        size="medium"
                                        disabled={loading || !verifyOtpPayload.OTP}
                                        sx={{
                                            mt: 1,
                                            borderRadius: 1.5,
                                            textTransform: "none",
                                            fontWeight: 600,
                                            py: 0.8,
                                        }}
                                    >
                                        {loading ? "Verifying..." : "Verify OTP"}
                                    </Button>
                                    <Button
                                        variant="text"
                                        size="small"
                                        onClick={handleBackToMobile}
                                        disabled={loading}
                                        sx={{ textTransform: "none", color: "#666" }}
                                    >
                                        ← Change Mobile Number
                                    </Button>
                                </Stack>
                            </Box>
                        )}

                        {/* STEP 3: Change Password Form */}
                        {!verifyOTP && changePassword && (
                            <Box component="form" onSubmit={handlePasswordSubmit} sx={{ maxWidth: 800, margin: "0 auto" }}>
                                <h1 className="account-deletion-title">Create New Password</h1>
                                <p style={{ textAlign: "center", marginBottom: "20px", color: "#666" }}>
                                    Enter your new password for <strong>{mobileNumber}</strong>
                                </p>

                                <Stack direction="column" spacing={1.5}>
                                    <TextField
                                        label="New Password"
                                        name="Password"
                                        type="password"
                                        value={changePasswordPayload.Password}
                                        onChange={handlePasswordChange}
                                        fullWidth
                                        required
                                        size="small"
                                        placeholder="Minimum 6 characters"
                                        autoFocus
                                    />
                                    <TextField
                                        label="Confirm Password"
                                        name="confirmPassword"
                                        type="password"
                                        value={changePasswordPayload.confirmPassword}
                                        onChange={handlePasswordChange}
                                        fullWidth
                                        required
                                        size="small"
                                        placeholder="Re-enter password"
                                    />
                                    <Button
                                        type="submit"
                                        variant="contained"
                                        size="medium"
                                        disabled={loading || !changePasswordPayload.Password || !changePasswordPayload.confirmPassword}
                                        sx={{
                                            mt: 1,
                                            borderRadius: 1.5,
                                            textTransform: "none",
                                            fontWeight: 600,
                                            py: 0.8,
                                        }}
                                    >
                                        {loading ? "Updating Password..." : "Update Password"}
                                    </Button>
                                </Stack>
                            </Box>
                        )}

                    </div>
                </div>
            </div>
        </>
    )
}