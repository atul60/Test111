import React, { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./CorporatePageElementsCss/CorporateReport.css";
import { FaSearch, FaDownload, FaCalendarAlt } from "react-icons/fa";
import { getUserData } from "../../utils/auth";
import {
  getBillIdWiseDownload,
  getBulkReports,
  getDownloadAllFile,
  getProfilebillData,
  getReportByBillId,
  getTestStatus,
  reportStatus,
} from "../../api/api";
import toast from "react-hot-toast";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { PDFDocument } from "pdf-lib";
import CorporateReportStatusModal from "./CorporateReportStatusModal";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import CorporateViewModal from "./CorporateViewModal";
import "./CorporatePageElementsCss/CorporateRechargeModal.css";
import CorpoaretePayment from "./CorpoaretePayment";
import CorpoarateDownloadAllModal from "./CorpoarateDownloadAllModal";
import CustomLoader from "../../common/loader/CustomLoader";
import CorporateSelectedDownloadModal from "./CorporateSelectedDownloadModal";
const CorporateReport = () => {
  const price = getUserData()?.CCBalance || "0.00";

  const raw = localStorage.getItem("rb_corp_creds");
  const parsed = raw ? JSON.parse(raw) : {};
  const mobileNo = parsed?.mobile_no || "";
  const password = parsed?.password || "";
  const [billList, setBillList] = useState([]);
  const [reportList, setReportList] = useState([]);
  const [toggle, setToggle] = useState(false);
  useEffect(() => {
    const loadInitialData = async () => {
      setLoading(true);
      try {
        const today = new Date();
        const defaultStart = new Date();
        defaultStart.setDate(today.getDate() - 1);

        const minAllowed = new Date();
        minAllowed.setDate(today.getDate() - 7);

        setStartDate(defaultStart);
        setEndDate(today);

        const from = formatForPayload(defaultStart);
        const to = formatForPayload(today);
        setFromDate(from);
        setToDate(to);

        const centerId = getUserData()?.centerid;

        const payload = {
          Center_ID: centerId,
          From_date: from,
          LoginTypeVR: "CC",
          RBAuthKey: "RBDWAh!Q1s74e",
          To_date: to,
          mobile_no: mobileNo,
          password: password,
        };

        const response = await getProfilebillData(payload);
        console.log("Initial bill list response:", response);

        if (response.data?.status === "success") {
          let bills = response?.data?.data || [];

          // ✅ Fetch status for every bill simultaneously
          const updatedBills = await Promise.all(
            bills.map(async (bill) => {
              const status = await fetchBillStatus(bill.BillID);
              return { ...bill, ReportStatus: status };
            })
          );

          setBillList(updatedBills);
          setFilteredList(updatedBills);
        }
      } catch (err) {
        console.log("Failed initial load:", err);
      } finally {
        setLoading(false);
      }
    };

    loadInitialData();
  }, []);
  const fetchBillStatus = async (billId) => {
    // console.log("Fetching status for BillID:", billId);
    try {
      const payload = {
        BillID: billId,
        RBAuthKey: "RBDWAh!Q1s74e",
      };

      const response = await reportStatus(payload);

      if (response.data?.status === "success") {
        const reportList = response?.data?.data || [];

        // If ANY report is pending → status = Pending
        const hasPending = reportList.some(
          (r) => r.ReportStatus?.toLowerCase() === "pending"
        );
        if (hasPending) return "Pending";

        // If ALL are completed → Completed
        const allCompleted = reportList.every(
          (r) => r.ReportStatus?.toLowerCase() === "completed"
        );
        if (allCompleted) return "Completed";

        // Fallback
        return "Pending";
      }

      return "Pending";
    } catch (err) {
      return "Pending";
    }
  };

  const FetchListOfDateRange = async (from, to) => {
    if (!from || !to) {
      toast.error("Please select both From and To dates.");
      return;
    }
    if (from > to) {
      toast.error("From date cannot be greater than To date.");
      return;
    }
    setLoading(true);
    try {
      const centerId = getUserData()?.centerid;

      const payload = {
        Center_ID: centerId,
        From_date: from,
        LoginTypeVR: "CC",
        RBAuthKey: "RBDWAh!Q1s74e",
        To_date: to,
        mobile_no: mobileNo,
        password: password,
      };

      const response = await getProfilebillData(payload);
      console.log("Initial bill list response:", response);

      if (response.data?.status === "success") {
        let bills = response?.data?.data || [];
        setLoading(false);

        // ✅ Fetch status for every bill simultaneously
        const updatedBills = await Promise.all(
          bills.map(async (bill) => {
            const status = await fetchBillStatus(bill.BillID);
            return { ...bill, ReportStatus: status };
          })
        );

        setBillList(updatedBills);
        setFilteredList(updatedBills);
      }
    } catch (err) {
      console.log("Failed initial load:", err);
    } finally {
      setLoading(false);
    }
  };

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [dateError, setDateError] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const datepickerRef = React.useRef(null);
  const [modalStatus, setModalStatus] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const [reports, setReports] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [rechargeModal, setRechargeModal] = useState(false);
  const [downloadAllModal, setDownloadAllModal] = useState(false);
  const [downloadData, setDownloadData] = useState([]);
  const [isDownloading, setIsDownloading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [filteredList, setFilteredList] = useState([]);
  const [selectedReport, setSelectedReport] = useState({});
  const [selectedDownloadModal, setSelectedDownloadModal] = useState(false);

  const handleBillList = async () => {
    // API call to fetch bill list can be implemented here
    const centerId = getUserData()?.centerid;
    try {
      const payload = {
        Center_ID: centerId,
        From_date: fromDate || "",
        LoginTypeVR: "CC",
        RBAuthKey: "RBDWAh!Q1s74e",
        To_date: toDate || "",
        mobile_no: mobileNo,
        password: password,
      };
      const response = await getProfilebillData(payload);
      if (response.data?.status === "success") {
        console.log("Bill list data:", response.data);
      }
    } catch (err) {}
  };

  // Keep date strings and Date objects in sync
  const onChangeFrom = (val) => {
    setFromDate(val);
    setDateError("");
  };

  const onChangeTo = (val) => {
    setToDate(val);
    setDateError("");
  };

  // helper to format Date -> YYYY-MM-DD
  const formatForPayload = (d) => {
    if (!d) return "";
    // Return date in DD/MM/YYYY as required by API payload
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${dd}-${mm}-${yyyy}`;
  };

  const handleSearch = () => {
    const query = search.trim().toLowerCase();

    if (!query) {
      setFilteredList(billList);
      return;
    }

    const filtered = billList.filter((bill) => {
      return (
        bill.PatientName?.toLowerCase().includes(query) ||
        bill.BillID?.toString().toLowerCase().includes(query) ||
        bill.NetAmt?.toString().toLowerCase().includes(query)
      );
    });

    setFilteredList(filtered);
  };

  const fetchReportViewStatus = async (billId) => {
    try {
      const payload = {
        BillID: billId,
        RBAuthKey: "RBDWAh!Q1s74e",
      };
      const response = await getTestStatus(payload);
      console.log("Report view status response:", response);
      if (response.data?.status === "success") {
        setReportList(response.data?.data || []);
        setModalStatus(true);
      }
    } catch (err) {
      console.log("Error fetching report view status:", err);
    }
  };

  const fetchViewReportofBillId = async (billId) => {
    try {
      const payload = {
        BillID: billId,
        RBAuthKey: "RBDWAh!Q1s74e",
      };

      const response = await reportStatus(payload);

      if (response.data?.status === "success") {
        setReports(response.data?.data || []);
        setViewModal(true);
      }
    } catch (err) {
      console.log("Error fetching report view status:", err);
    }
  };

  const handleDownloadReports = async (billId) => {
    setLoading(true);
    try {
      const payload = { BillID: billId, RBAuthKey: "RBDWAh!Q1s74e" };
      const response = await reportStatus(payload);

      if (response.data?.status !== "success") {
        toast.error("Could not fetch reports.");
        return;
      }

      const reportList = response.data?.data || [];

      if (reportList.length === 0) {
        toast.error("No reports available.");
        return;
      }

      // ✅ Pass ALL report objects to the ZIP function
      handleDownloadRow(billId, reportList);
    } catch (err) {
      console.log("Download error:", err);
      toast.error("Failed to download reports.");
    } finally {
      setLoading(false);
    }
  };

  const handleShowBill = (url) => {
    if (!url) return;
    window.open(url, "_blank");
  };
  const handleViewStatus = (billId) => {
    fetchReportViewStatus(billId);
  };
  const handleReportView = (billId) => {
    fetchViewReportofBillId(billId);
  };

  const handleDownloadRow = async (billId, reports) => {
    if (!reports || reports.length === 0) {
      toast.error("No reports available to download.");
      return;
    }

    const zip = new JSZip();

    for (const rep of reports) {
      const urls = [];

      if (rep.report_image_url) {
        urls.push({
          url: rep.report_image_url,
          name: `${rep.TestName || rep.TestID}_PatientCopy`,
        });
      }

      if (rep.report_image_url_print) {
        urls.push({
          url: rep.report_image_url_print,
          name: `${rep.TestName || rep.TestID}_DoctorCopy`,
        });
      }

      for (const u of urls) {
        try {
          const resp = await getBillIdWiseDownload({ printUrl: u.url });
          if (resp?.data?.status === "success" && resp.data.data) {
            const fileUrl = resp.data.data;
            // resp.data.data may be a URL or a data: base64 string. Handle both.
            let blob = null;
            let contentType = "";
            if (typeof fileUrl === "string" && fileUrl.startsWith("data:")) {
              // data:[<mediatype>][;base64],<data>
              const parts = fileUrl.split(",");
              const meta = parts[0];
              const base64 = parts[1];
              const m = meta.match(/data:([^;]+);base64/);
              contentType = m ? m[1] : "application/octet-stream";
              const byteChars = atob(base64);
              const byteNumbers = new Array(byteChars.length);
              for (let i = 0; i < byteChars.length; i++) {
                byteNumbers[i] = byteChars.charCodeAt(i);
              }
              const byteArray = new Uint8Array(byteNumbers);
              blob = new Blob([byteArray], { type: contentType });
            } else {
              const fetched = await fetch(fileUrl);
              if (!fetched.ok)
                throw new Error(`Failed to fetch prepared file: ${fileUrl}`);
              const ct = fetched.headers.get("content-type");
              contentType = ct || "";
              blob = await fetched.blob();
            }

            // detect extension: prefer content-type, else fallback to URL extension, else default to pdf
            const mime = (contentType || blob.type || "").toLowerCase();
            let ext = "pdf";
            if (mime.includes("pdf")) ext = "pdf";
            else if (mime.includes("jpeg") || mime.includes("jpg")) ext = "jpg";
            else if (mime.includes("png")) ext = "png";
            else {
              // try extracting from fileUrl
              try {
                const urlLower = String(fileUrl).toLowerCase();
                if (urlLower.endsWith(".pdf")) ext = "pdf";
                else if (
                  urlLower.endsWith(".jpg") ||
                  urlLower.endsWith(".jpeg")
                )
                  ext = "jpg";
                else if (urlLower.endsWith(".png")) ext = "png";
              } catch (e) {}
            }

            zip.file(`${u.name}.${ext}`, blob);
          }
        } catch (err) {
          zip.file(`ERROR_${u.name}.txt`, `Error downloading ${u.url}`);
        }
      }
    }

    const content = await zip.generateAsync({ type: "blob" });
    saveAs(content, `${billId}_reports.zip`);
    toast.success("Reports downloaded successfully!");
  };

  const handleDownloadAllReports = async () => {
    setDownloadAllModal(true);
    setToggle(!toggle);
  };

  const downloadReportsAsZip = async (pdfUrls) => {
    setIsDownloading(true);
    setProgress(0);

    const total = pdfUrls.length;
    let completed = 0;

    // Step 1: Create merged PDF
    const mergedPdf = await PDFDocument.create();

    for (const url of pdfUrls) {
      try {
        const arrayBuffer = await fetch(url).then((res) => res.arrayBuffer());
        const tempPdf = await PDFDocument.load(arrayBuffer);
        const copiedPages = await mergedPdf.copyPages(
          tempPdf,
          tempPdf.getPageIndices()
        );
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      } catch (err) {
        toast.error("Error merging:", err);
      }

      completed++;
      setProgress(Math.round((completed / total) * 100));
    }

    // Step 2: Convert merged PDF to Blob
    const mergedPdfBytes = await mergedPdf.save();
    const mergedBlob = new Blob([mergedPdfBytes], { type: "application/pdf" });

    // Step 3: Add the merged PDF to ZIP
    const zip = new JSZip();
    zip.file("RB Merged Report.pdf", mergedBlob);

    // Step 4: Create ZIP blob and download
    const zipBlob = await zip.generateAsync({ type: "blob" });
    const today = new Date().toLocaleDateString("en-GB").replace(/\//g, "-");
    const zipName = `RB Merged Report ${today}.zip`;

    saveAs(zipBlob, zipName);
    toast.success("Reports downloaded successfully!");

    setIsDownloading(false);
  };

  const handleOnProceed = (withHeader) => async () => {
    setLoading(true);
    try {
      const payload = {
        centerId: getUserData()?.centerid,
        From_date: fromDate || "",
        To_date: toDate || "",
        option: withHeader ? "option1" : "option2",
        RBAuthKey: "RBDWAh!Q1s74e",
      };
      const response = await getBulkReports(payload);
      const pdfList = response?.data?.bucketUrlData || [];
      await downloadReportsAsZip(pdfList);
      console.log("Bulk reports response:", response);
    } catch (err) {
      toast.error("Failed to download bulk reports. Please try again.");
      console.log("Error downloading bulk reports:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectedReports = async (billId, checked) => {
    if (checked) {
      try {
        setLoading(true);
        const payload = {
          RBAuthKey: "RBDWAh!Q1s74e",
          Bill_id: billId,
        };
        const response = await getReportByBillId(payload);

        if (response?.data?.status === "success") {
          const reports = response?.data?.data || [];
          setSelectedReport((prev) => ({
            ...prev,
            [billId]: reports,
          }));
        }
      } catch (err) {
        console.log("Error fetching report by bill id:", err);
      } finally {
        setLoading(false);
      }
    } else {
      // if unchecked, remove it
      setSelectedReport((prev) => {
        const updated = { ...prev };
        delete updated[billId];
        return updated;
      });
    }
  };

  const handleSelectedReportDownload = async () => {
    if (Object.keys(selectedReport).length === 0) {
      toast.error("Please select at least one bill to download reports.");
      return;
    }
    setSelectedDownloadModal(true);
  };

  const handleOnProceedSelected = (withHeader) => async () => {
    const allReports = Object.values(selectedReport).flat();
    if (allReports.length === 0) {
      toast.error("No reports available to download.");
      return;
    }

    setIsDownloading(true);
    try {
      const pdfUrls = [];

      for (const rep of allReports) {
        // based on header option, pick correct URLs
        if (withHeader) {
          if (rep.report_image_url) pdfUrls.push(rep.report_image_url);
        } else {
          if (rep.report_image_url_print)
            pdfUrls.push(rep.report_image_url_print);
        }
      }

      if (pdfUrls.length === 0) {
        toast.error("No valid PDF URLs found.");
        return;
      }

      await downloadReportsAsZip(pdfUrls);
    } catch (err) {
      console.error("Error downloading selected reports:", err);
      toast.error("Failed to download selected reports.");
    } finally {
      setIsDownloading(false);
      setSelectedReport({});
      setSelectedDownloadModal(false);
    }
  };

  return (
    <div className="corp-page">
      {loading && <CustomLoader />}
      {/* HEADER */}
      <div className="corp-header">
        <div className="balance-box">
          <span>CC Balance : ₹ {price}</span>
          <span className="refresh-icon">⟳</span>
        </div>
        <button className="recharge-btn" onClick={() => setShowModal(true)}>
          Recharge Now
        </button>
      </div>

      {/* <h1 className="corp-title">Corporate Reports List</h1> */}
      {/* <div className="heading-line"></div> */}

      {/* FILTER + ACTIONS */}
      <div className="corp-filter-card">
        <div className="filter-row">
          <div className="search-box">
            <input
              type="text"
              name="search"
              placeholder="Search"
              onChange={(e) => {
                setSearch(e.target.value);
                handleSearch(e.target.value); // triggers search while typing
              }}
            />
            <span className="search-icon">
              <i className="fa fa-search"></i>
            </span>
          </div>

          <div className="date-range-box">
            {/* <label>Maximum 7 days date range allow</label> */}
            <div
              className="date-input-row"
              style={{ alignItems: "center", position: "relative" }}
            >
              <DatePicker
                selectsRange
                startDate={startDate}
                endDate={endDate}
                minDate={(() => {
                  const d = new Date();
                  d.setDate(d.getDate() - 7);
                  return d;
                })()}
                maxDate={(() => {
                  const d = new Date();
                  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
                })()}
                onChange={(dates) => {
                  const [start, end] = dates;
                  setStartDate(start);
                  setEndDate(end);
                  if (start) onChangeFrom(formatForPayload(start));
                  if (end) onChangeTo(formatForPayload(end));
                }}
                isClearable={false}
                className="custom-input"
                ref={datepickerRef}
                dateFormat="dd/MM/yyyy"
                placeholderText={"Select date range"}
              />
              {/* calendar icon inside input (click opens picker) */}
              <span
                className="calendar-icon"
                onClick={() => datepickerRef.current?.setOpen(true)}
                aria-hidden
              >
                <FaCalendarAlt />
              </span>
              <button
                className="search-btn"
                onClick={() => FetchListOfDateRange(fromDate, toDate)}
                style={{ marginLeft: 8 }}
              >
                {" "}
                <FaSearch />{" "}
              </button>
            </div>
            {dateError && (
              <div style={{ color: "red", marginTop: 8 }}>{dateError}</div>
            )}
          </div>

          {/* <button className="search-btn">
              <FaSearch />
            </button> */}

          <button
            className="download-selected-btn"
            onClick={() => {
              handleSelectedReportDownload();
            }}
          >
            Download Selected Report(s)
            <FaDownload />
          </button>

          <button
            className="download-bulk-btn"
            onClick={handleDownloadAllReports}
          >
            Download Bulk Report(s)
            <FaDownload />
          </button>
        </div>

        <p className="note-text">
          Note: Maximum 7 days date range is allowed. 'First Date' should not be
          greater than 'Second Date'.
        </p>

        {/* Status Indicators */}
        <div className="status-row">
          <div className="status-item">
            <span className="status-dot green"></span> Report Completed
          </div>
          <div className="status-item">
            <span className="status-dot yellow"></span> Report Pending
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="corp-table-container">
        <table className="corp-table">
          <thead>
            <tr>
              <th></th>
              <th>Acc No</th>
              <th>Date</th>
              <th>Patient Name</th>
              <th>Bill Amount</th>
              <th>View Bill</th>
              <th>Status</th>
              <th>Report Status</th>
              <th>View</th>
              <th>Reports</th>
            </tr>
          </thead>
          {filteredList.map((bill, index) => (
            <tbody>
              <tr
                className={
                  bill?.ReportStatus === "Completed"
                    ? "completed-row"
                    : "pending-row"
                }
              >
                <td
                  onClick={() => {
                    handleSelectedReports(bill?.BillID);
                  }}
                >
                  <input
                    type="checkbox"
                    onChange={(e) =>
                      handleSelectedReports(bill?.BillID, e.target.checked)
                    }
                    checked={!!selectedReport[bill?.BillID]}
                  />
                </td>
                <td>{bill?.BillID}</td>
                <td>{bill?.BillDate}</td>
                <td>{bill?.PatientName}</td>
                <td>{bill?.NetAmt}</td>
                <td
                  style={{ cursor: "pointer" }}
                  onClick={() => handleShowBill(bill?.Bill_pdf_url)}
                >
                  🔗
                </td>
                <td
                  style={{ cursor: "pointer" }}
                  onClick={() => handleViewStatus(bill?.BillID)}
                >
                  ⬇
                </td>
                {bill?.ReportStatus === "Completed" ? (
                  <td className="status-completed">✅ {bill?.ReportStatus}</td>
                ) : (
                  <td className="status-pending">⏳ {bill?.ReportStatus}</td>
                )}

                <td
                  style={{ cursor: "pointer" }}
                  onClick={() => handleReportView(bill?.BillID)}
                >
                  <FaEye />
                </td>
                <td>
                  <button
                    className="download-row-btn"
                    onClick={() => handleDownloadReports(bill?.BillID)}
                    disabled={price === "0.00"}
                    style={{
                      opacity: price === "0.00" ? 0.5 : 1,
                      cursor:
                       price === "0.00" ? "not-allowed" : "pointer",
                    }}
                  >
                    Download Reports <FaDownload />
                  </button>
                </td>
              </tr>
            </tbody>
          ))}
        </table>
        {modalStatus && (
          <CorporateReportStatusModal
            open={modalStatus}
            onClose={() => setModalStatus(false)}
            //   bill={selectedBill}
            reportList={reportList}
          />
        )}
        {viewModal && (
          <CorporateViewModal
            open={viewModal}
            onClose={() => setViewModal(false)}
            reports={reports}
          />
        )}
        {showModal && (
          <div className="recharge-overlay">
            <div className="recharge-modal">
              <div className="recharge-header">
                <h3 className="recharge-title">Account Recharge</h3>
              </div>

              <button
                className="recharge-close"
                onClick={() => setShowModal(false)}
                aria-label="Close"
              >
                ✕
              </button>

              <div className="recharge-body">
                <h4 className="recharge-question">
                  Do you want to Recharge your account now ?
                </h4>

                <div className="recharge-options">
                  <label className="recharge-option">
                    <input
                      type="radio"
                      name="recharge"
                      onChange={() => {
                        setShowModal(false);
                        setRechargeModal(true);
                      }}
                    />{" "}
                    <span>Yes</span>
                  </label>
                  <label className="recharge-option">
                    <input
                      type="radio"
                      name="recharge"
                      onChange={() => setShowModal(false)}
                    />{" "}
                    <span>No</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}

        {rechargeModal && (
          <CorpoaretePayment
            open={rechargeModal}
            onClose={() => setRechargeModal(false)}
            balance={price}
            // onPay={handleRecharge}
          />
        )}
        {downloadAllModal && (
          <CorpoarateDownloadAllModal
            totalReports={billList.length}
            fromDate={fromDate}
            toDate={toDate}
            onClose={() => setDownloadAllModal(false)}
            onProceed={handleOnProceed}
            isDownloading={isDownloading}
            progress={progress}
          />
        )}
        {selectedDownloadModal && (
          <CorporateSelectedDownloadModal
            totalReports={Object.values(selectedReport).flat().length}
            onClose={() => setSelectedDownloadModal(false)}
            onProceed={handleOnProceedSelected} // pass handler
            isDownloading={isDownloading}
            progress={progress}
          />
        )}
      </div>
    </div>
  );
};

export default CorporateReport;
