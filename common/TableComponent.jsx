import React, { use, useState } from "react";
import { useCart } from "../Contexts/Cart.contexts";
import HomeCollectionUpdate from "../PageElements/HomeCollectionPageElements/HomeCollectionUpdate";

const TableComponent = () => {
  const { addToCart, cartItems } = useCart();
  console.log("Cart Items in Table Component:", cartItems);
  const [showModal, setShowModal] = useState(false);

  const handleModalShow = () => {
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);

  }

  return (
    <div>
      <div
        style={{
          maxWidth: "600px",
          margin: "20px 5px",
          border: "1px solid #e0e0e0",
          borderRadius: "10px",
          overflow: "hidden",
          boxShadow: "0 3px 8px rgba(0,0,0,0.08)",
        }}
      >
        {/* Table Section */}
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "14px",
          }}
        >
          <thead>
            <tr style={{ background: "#f7f9fa", textAlign: "left" }}>
              <th style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>
                Test Name
              </th>
              <th style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>
                Price
              </th>
              <th style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>
                Action
              </th>
            </tr>
          </thead>
          {cartItems?.map((item, index) => (
            <tbody key={index}>
              <tr>
                <td
                  style={{
                    padding: "8px 10px",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  {item.product}
                </td>
                <td
                  style={{
                    padding: "8px 10px",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  {item.price}
                </td>
                <td
                  style={{
                    padding: "8px 10px",
                    borderBottom: "1px solid #eee",
                    // textAlign: "center",
                  }}
                >
                  <button
                    style={{
                      padding: "5px 12px",
                      background: "#0fb7a4",
                      border: "none",
                      color: "#fff",
                      fontSize: "13px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      transition: "0.3s",
                    }}
                    onMouseOver={(e) => (e.target.style.background = "#0a7d72")}
                    onMouseOut={(e) => (e.target.style.background = "#0fb7a4")}
                    onClick={handleModalShow}
                  >
                    Update
                  </button>
                </td>
              </tr>
            </tbody>
          ))}
        </table>

        {/* Total Section */}
        <div
          style={{
            textAlign: "right",
            padding: "15px 20px",
            background: "#f0faf9",
            borderTop: "2px solid #0fb7a4",
            fontSize: "16px",
            fontWeight: "600",
            color: "#0a7d72",
          }}
        >
          Total: ₹
          {cartItems.reduce((sum, item) => sum + (Number(item.price) || 0), 0)}
        </div>
      </div>
      {showModal && (
        <HomeCollectionUpdate 
        onClose={handleModalClose}
        />
       
      )}
    </div>
  );
};

export default TableComponent;
