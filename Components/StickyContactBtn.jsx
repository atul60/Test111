import "./ComponentsStyles/StickyContactButtons.css";
import { FaPhone, FaShoppingCart } from "react-icons/fa6";
import { RiShoppingCartFill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { FaPrescription } from "react-icons/fa";
import React, { useState } from "react";

import { useCart } from "../Contexts/Cart.contexts";
import CallBackModal from "../PageElements/HomePageElements/CallBackModal";
import PrescriptionUpload from "../PageElements/HomePageElements/PrescriptionUpload";

const StickyContactButtons = () => {
  const { cartItems } = useCart();
  const navigator = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="sticky-buttons">
      <div className="hero-float-icons">
        <button
          className="icon-circle cart-btn"
          onClick={() => navigator("/cart")}
          title="Go to Cart"
        >
          <RiShoppingCartFill size={25} color="black" />
          {cartItems.length > 0 && (
            <span className="cart-badge">{cartItems.length}</span>
          )}
        </button>
        <button
          className="icon-circle"
          title="Call Us"
          onClick={() => setModalOpen(true)}
        >
          <FaPhone size={25} color="black" />
        </button>

        <button className="icon-circle" title="Upload prescription" onClick={() => setShowModal(true)}>
          <FaPrescription size={25} color="black" />
        </button>
      </div>
      {modalOpen && <CallBackModal onClose={() => setModalOpen(false)} />}
      {showModal && <PrescriptionUpload onClose={() => setShowModal(false)} />}
    </div>
  );
};

export default StickyContactButtons;
