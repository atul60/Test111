import { useEffect, useState, useRef } from "react";
import "./OurPackagesPageCss/PackageDetailsModal.css";

import { useCart } from "../../Contexts/Cart.contexts";

import { IoIosArrowDropdown } from "react-icons/io";

export default function PackageDetailsModal({ isOpen, onClose, packageData }) {
  const { addToCart } = useCart();

  const [expandedTests, setExpandedTests] = useState([]);
  const modalRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (packageData?.testDetails) {
      setExpandedTests(Array(packageData.testDetails.length).fill(false));
    }
  }, [packageData]);

  const toggleTest = (index) => {
    setExpandedTests((prev) =>
      prev.map((item, i) => (i === index ? !item : item))
    );
  };

  const handleOverlayClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose(); // close when clicked outside
    }
  };

  if (!isOpen || !packageData) return null;

  const handleAddToCart = () => {
    addToCart({
      id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
      product: packageData.title,
      // components: packageData.tests,
      price: packageData.price,
      quantity: 1,
    });
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content-package" ref={modalRef}>
        <div style={{ color: "#0fb7a4", marginTop: "-20px" }}>
          <h2>{packageData?.service_name || "NA"}</h2>
          <hr
            style={{
              border: "none",
              borderBottom: "1px solid #e0e0e0",
              margin: "0.5rem 0 1rem 0",
            }}
          />
        </div>

        <div className="detail-row">
          <span className="detail-label">Department:</span>
          <span className="detail-value">
            {packageData?.Department || "NA"}
          </span>
        </div>

        <div className="detail-row">
          <span className="detail-label">Key:</span>
          <span className="detail-value">
            {packageData?.service_key || "NA"}
          </span>
        </div>

        <div className="detail-row">
          <span className="detail-label">Preparation:</span>
          <span className="detail-value">
            {packageData?.service_preperation || "NA"}
          </span>
        </div>

        {packageData?.ReportTimeInDays === 0 ?
        (
          <div className="detail-row">
          <span className="detail-label">Reporting Time:</span>
          <span className="detail-value">
            {"Same Day"}
          </span>
        </div>
        ):(
           <div className="detail-row">
          <span className="detail-label">Reporting Time:</span>
          <span className="detail-value">
            {packageData?.ReportTimeInDays || "NA"}
          </span>
        </div>
        )
        }

       

        {/* <div style={{ display: "flex", marginBottom: "6px" }}>
          <span style={{ color: "#0fb7a4", fontWeight: "500", width: "120px" }}>
            Info:
          </span>
          <span style={{ color: "#555",fontSize:'14px' }}>
            {packageData?.service_info || "NA"}
          </span>
        </div>

        
        <div style={{ display: "flex", marginBottom: "6px" }}>
          <span style={{ color: "#0fb7a4", fontWeight: "500", width: "120px" }}>
            For:
          </span>
          <span style={{ color: "#555",fontSize:'14px' }}>
            {packageData?.service_for || "NA"}
          </span>
        </div> */}

        {/* {packageData.testDetails?.length > 0 ? (
                    <div className="test-details">
                        {packageData.testDetails.map((test, index) => (
                            <div key={index} className="test-item">
                                <div
                                    className="test-header"
                                    onClick={() => toggleTest(index)}
                                >
                                    {test.name}
                                    <span className="dropdown-icon">
                                        {expandedTests[index] ? '▲' : '▼'}
                                    </span>
                                </div>
                                {expandedTests[index] && (
                                    <div className="test-description">
                                        <p><strong>Department:</strong> {test.department}</p>
                                        <p><strong>Report Time:</strong> {test.reportTime} day(s)</p>
                                        <p><strong>Preparation:</strong> {test.preparation}</p>
                                        <p><strong>Service Key:</strong> {test.serviceKey}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <p style={{ color: 'gray' }}>No detailed test information available.</p>
                )} */}

        <div className="modal-buttons">
          <button onClick={onClose} className="rbdButton reset-Btn">
            {" "}
            <span className="btn-text">Close</span>
          </button>
          <button className=" rbdButton" onClick={handleAddToCart}>
            <span className="btn-text">Add To Cart</span>{" "}
          </button>
        </div>
      </div>
    </div>
  );
}
