import { useState } from "react";
import "./ViewReportsPageCSS/ViewReportForm.css";
import { IoMdHelpCircleOutline } from "react-icons/io";
import { getViewReport } from "../../api/api";
import { parseBillId } from "../../utils/helper";
import toast from "react-hot-toast";
import ShowReport from "./ShowReport";
import CustomLoader from "../../common/loader/CustomLoader";
import helpImage from "../../Assets/RB_Pay (1).png";


export default function ViewReportFormSection() {
  const [formData, setFormData] = useState({
    char: "",
    digit1: "",
    digit2: "",
    surname: "",
  });
  const [errors, setErrors] = useState({});
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const isFormValid = () => {
  return (
    formData.char &&
    formData.digit1 &&
    formData.digit2 &&
    formData.surname.trim() &&
    !errors.char &&
    !errors.digit1 &&
    !errors.digit2 &&
    !errors.surname
  );
};

  const handleCharChange = (e, nextId) => {
    const value = e.target.value.replace(/[^a-zA-Z]/g, "").toUpperCase();
    setFormData((prev) => ({ ...prev, char: value }));
    if (value.length === 2) document.getElementById(nextId)?.focus();
  };

  const handleDigitChange = (e, key, nextId, maxLength) => {
    let value = e.target.value.replace(/\D/g, "");

    if (key === "digit1" && value.length === 2) {
      if (value < 1 || value >= 31) {
        toast.error("Invalid! Please enter a value between 01 and 31.");
        value = "";
      }
    }

    setFormData((prev) => ({ ...prev, [key]: value }));

    if (value.length === maxLength && !(key === "digit1" && value === "")) {
      document.getElementById(nextId)?.focus();
    }
  };

  const handleSurnameChange = (e) => {
    setFormData((prev) => ({ ...prev, surname: e.target.value }));
  };

  const handleResetForm = () => {
    setFormData({
      char: "",
      digit1: "",
      digit2: "",
      surname: "",
    });
    document.getElementById("char")?.focus();
  };

  const handleNeedhelp = (e) => {
   
    setShowPopup(true);
  };

  const handleBlur = (field, value) => {
    if (!value.trim()) {
      setErrors((prev) => ({ ...prev, [field]: "Required" }));
    } else {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleGoBack = () => {
    setReports([]);
    handleResetForm();
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  const handleFindReports = async () => {
    const billId = `${formData.char}${formData.digit1}-${formData.digit2}`;

    const payload = {
      RBAuthKey: "RBDWAh!Q1s74e",
      Bill_id: billId,
      FYear: parseBillId(billId)?.financialYear || "",
      sur_name: formData.surname.trim(),
    };

    try {
      setLoading(true); // ✅ Start loader
      const response = await getViewReport(payload);
      console.log("View Report Response:", response);

      const reports = response?.data?.data;

      if (Array.isArray(reports) && reports.length > 0) {
        setReports(reports);
      } else {
        const msg =
          response?.data?.message?.toString() ||
          "No reports found for given details!";
        toast.error(msg);
      }
    } catch (error) {
      console.error("Error fetching reports:", error);
      toast.error("Something went wrong. Please try again later!");
    } finally {
      setLoading(false); // ✅ Stop loader
    }
  };

  return (
    <>
      {/* ✅ Loader Overlay */}
      {loading && (
        <div >
          <CustomLoader />
        </div>
      )}

      {reports.length > 0 ? (
        <ShowReport reports={reports} onBack={handleGoBack} />
      ) : (
        <div className="report-form-container">
          <div className="reportTextSection">
            <h3 className="form-heading">Your Acc No.</h3>
            <h5 onClick={handleNeedhelp} style={{ cursor: "pointer" }}>
              <IoMdHelpCircleOutline size={25} />
              <i>Need Help?</i>
            </h5>
          </div>

          <div className="credentials-section">
            {/* === Inputs === */}
            <div className="input-wrapper">
              <label htmlFor="char">
                Char<span style={{ color: "red" }}>*</span>
              </label>
              <input
                id="char"
                type="text"
                maxLength={2}
                placeholder="Enter Char"
                className="input-field smallField"
                value={formData.char}
                autoComplete="off"
                onChange={(e) => handleCharChange(e, "digit1")}
                onBlur={(e) => handleBlur("char", e.target.value)}
              />
              {errors.char && (
                <span style={{ color: "red", fontSize: "14px" }}>
                  {errors.char}
                </span>
              )}
            </div>

            <div className="input-wrapper">
              <label htmlFor="digit1">
                Digit<span style={{ color: "red" }}>*</span>
              </label>
              <input
                id="digit1"
                type="text"
                name="billno"
                maxLength={2}
                placeholder="Enter 2 Digit"
                className="input-field smallField"
                value={formData.digit1}
                autoComplete="off"
                onChange={(e) => handleDigitChange(e, "digit1", "digit2", 2)}
                onBlur={(e) => handleBlur("digit1", e.target.value)}
              />
              {errors.digit1 && (
                <span style={{ color: "red", fontSize: "14px" }}>
                  {errors.digit1}
                </span>
              )}
            </div>

            <div className="input-wrapper">
              <label htmlFor="digit2">
                Digits<span style={{ color: "red" }}>*</span>
              </label>
              <input
                id="digit2"
                type="text"
                maxLength={4}
                placeholder="Enter 4 Digits"
                className="input-field smallField"
                value={formData.digit2}
                autoComplete="off"
                onChange={(e) => handleDigitChange(e, "digit2", "surname", 4)}
                onBlur={(e) => handleBlur("digit2", e.target.value)}
              />
              {errors.digit2 && (
                <span style={{ color: "red", fontSize: "14px" }}>
                  {errors.digit2}
                </span>
              )}
            </div>

            <div className="input-wrapper">
              <label htmlFor="surname">
                Surname<span style={{ color: "red" }}>*</span>
              </label>
              <input
                id="surname"
                type="text"
                placeholder="Enter Surname"
                className="input-field"
                value={formData.surname}
                onChange={handleSurnameChange}
                onBlur={(e) => handleBlur("surname", e.target.value)}
                autoComplete="off"
              />
              {errors.surname && (
                <span style={{ color: "red", fontSize: "14px" }}>
                  {errors.surname}
                </span>
              )}
            </div>
          </div>

          <div className="lowerSectionButton viewReportBtnSection">
            <button
              className="rbdButton reportBtn"
              type="button"
              onClick={handleFindReports}
              disabled={!isFormValid() || loading}
            >
              <span className="btn-text">Find Reports</span>
            </button>
            <button
              className="rbdButton reset-Btn reportBtn"
              type="button"
              onClick={handleResetForm}
            >
              <span className="btn-text">Reset</span>
            </button>
          </div>
        </div>
      )}

      {showPopup && (
        <div className="help-overlay" onClick={closePopup}>
          <div
            className="help-popup"
            onClick={(e) => e.stopPropagation()} 
          >
            <img
              src={helpImage}
              alt="Help"
              style={{ width: '100%', borderRadius: '10px', display: 'block' }}
            />
          </div>
        </div>
                    )}
    </>
  );
}
