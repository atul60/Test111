import React, { useEffect, useState } from "react";
import './HomeCollectionCss/HomeCollection.css';
import { getTestList } from "../../api/api";
import { useCart } from "../../Contexts/Cart.contexts";

const HomeCollectionUpdate = ({ onClose,testList,setTestList,setToggle }) => {

    
  const { cartItems, addToCart, removeFromCart } = useCart();
    // Add or remove test from cart when checkbox is toggled
    const handleCheckboxChange = (test) => {
      const isChecked = cartItems.some(item => item.id === test.service_id);
      if (isChecked) {
        removeFromCart(test.service_id);
      } else {
        addToCart({
          id: test.service_id,
          product: test.service_name,
          price: test.price,
          quantity: 1,
        });
      }
    };
    // useEffect(() => {
    //     fetchTestListData();
    // }, []);

    // const fetchTestListData = async () => {
    //     const payload = {
    //       RBAuthKey: "RBDWAh!Q1s74e",
    //       Center_ID: "",
    //       search_key: "",
    //     };
    //     try {
    //       setLoading(true);
    //       const res = await getTestList(payload);
    //       setTests(res?.data?.data);
    //     } catch (error) {
    //       console.error("Error fetching test list:", error);
    //     } finally {
    //       setLoading(false);
    //     }
    //   };
    
    


  return (
    // 🔹 Overlay (dark background + center alignment)
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999, // make sure it overlays everything
      }}
    >
      {/* 🔹 Modal Box */}
      <div
      className="modal-box"
        style={{
          maxWidth: "650px",
          width: "90%",
          background: "#fff",
          border: "1px solid #ddd",
          borderRadius: "12px",
          boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
          fontFamily: "Arial, sans-serif",
          overflow: "hidden",
        }}
      >
        {/* Header with cross */}
        <div
          style={{
            padding: "15px 20px",
            borderBottom: "1px solid #ddd",
            fontSize: "20px",
            fontWeight: "600",
            color: "#0fb7a4",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span>Test Details</span>
          <button
            style={{
              border: "none",
              background: "transparent",
              fontSize: "22px",
              fontWeight: "bold",
              color: "#888",
              cursor: "pointer",
            }}
            onClick={onClose}
          >
            ✖
          </button>
        </div>

        {/* Search Bar */}
        <div
          style={{
            padding: "10px 20px",
            borderBottom: "1px solid #eee",
            display: "flex",
            alignItems: "center",
          }}
        >
          <input
            type="text"
            placeholder="Search by Tests/packges"
            onChange={(e) => {

              const searchTerm = e.target.value.toLowerCase();
              if(!searchTerm) {
                // setTestList(testList);
                setToggle(prev => !prev);
              } else {
                const filteredTests = testList.filter(test =>
                  test.service_name.toLowerCase().includes(searchTerm)
                );
                setTestList(filteredTests);
              }
            }}
            style={{
              flex: 1,
              padding: "8px 12px",
              border: "1px solid #ccc",
              borderRadius: "6px",
              outline: "none",
            }}
          />
          <span
            style={{ marginLeft: "8px", color: "#0fb7a4", fontSize: "18px" }}
          >
            🔍
          </span>
        </div>

        {/* Scrollable Table */}
        <div style={{ maxHeight: "250px", overflowY: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr
                style={{
                  background: "#0fb7a4",
                  color: "#fff",
                  textAlign: "left",
                  position: "sticky",
                  top: 0,
                  zIndex: 2,
                }}
              >
                <th style={{ padding: "10px 15px", width: "50px" }}> </th>
                <th style={{ padding: "10px 15px" }}>Test Name</th>
                <th style={{ padding: "10px 15px", width: "100px" }}>Price</th>
              </tr>
            </thead>
            <tbody>
              {testList.map((test, i) => (
                <tr
                  key={i}
                  style={{
                    background: i % 2 === 0 ? "#f7f7f7" : "#e9e9e9",
                  }}
                >
                  <td style={{ padding: "10px 15px" }}>
                    <input
                      type="checkbox"
                      checked={cartItems.some(item => item.id === test.service_id)}
                      onChange={() => handleCheckboxChange(test)}
                    />
                  </td>
                  <td style={{ padding: "10px 15px" }}>{test.service_name}</td>
                  <td style={{ padding: "10px 15px" }}>
                    ₹{test.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HomeCollectionUpdate;
