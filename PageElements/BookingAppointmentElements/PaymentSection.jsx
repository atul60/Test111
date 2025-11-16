import { IoArrowBack } from "react-icons/io5";
import { FaCcVisa, FaCcPaypal, FaCcStripe, FaUser, FaCreditCard, FaCalendarAlt, FaLock } from 'react-icons/fa';
import './BookingAppointmentCss/PaymentSection.css';

import cards from '../../Assets/cardsCompressed.png';
import paypal from '../../Assets/paypalCompressed.png';
import stripe from '../../Assets/stripeCompressed.png';

export default function PaymentSection({ onNext, onBack } = {}) {
    const testFees = 200, bookingFees = 20, Tax = 18, Discount = 15;

    return (
        <>
            <div className="step1-container">

                <div className="payment-container">
                    <div className="payment-form-section">
                        <h3>Payment Gateway</h3>
                        <div className="gateway-buttons">
                            <button className="gateway-btn active">
                                <img src={cards} alt="Visa" className="gateway-img" />
                                Credit Card
                            </button>
                            <button className="gateway-btn">
                                <img src={paypal} alt="Paypal" className="gateway-img" />
                                Paypal
                            </button>
                            <button className="gateway-btn">
                                <img src={stripe} alt="Stripe" className="gateway-img" />
                                Stripe
                            </button>
                        </div>

                        <div className="gateway-form">
                            <div className="gateway-input">
                                <FaUser className="gateway-icon" />
                                <input type="text" placeholder="Card Holder Name" />
                            </div>
                            <div className="gateway-input">
                                <FaCreditCard className="gateway-icon" />
                                <input type="text" placeholder="Card Number" />
                            </div>
                            <div className="gateway-input">
                                <FaCalendarAlt className="gateway-icon" />
                                <input type="text" placeholder="Expire Date" />
                            </div>

                            <div className="gateway-input">
                                <FaLock className="gateway-icon" />
                                <input type="text" placeholder="CVV" />
                            </div>

                        </div>
                    </div>

                    <div className="summary-section">
                        <h3>Booking Info</h3>
                        <div className="summary-info">
                            <p><strong>Date & Time</strong><br />10:00 - 11:00 AM, 15, Oct 2025</p>
                            <p><strong>Appointment type</strong><br />Clinic (Wellness Path)</p>
                        </div>
                        <hr style={{
                            margin: "1rem 0",
                            border: 'none',
                            borderTop: '1px solid #e0e0e0',
                            width: '100%',
                        }} />
                        <div className="summary-breakdown">
                            <h3>Payment Info</h3>
                            <p>Echocardiograms <span>₹{testFees}</span></p>
                            <p>Booking Fees <span>₹{bookingFees}</span></p>
                            <p>Tax <span>₹{Tax}</span></p>
                            <p className="discount-line">Discount <span>-₹{Discount}</span></p>
                        </div>
                        <button className="summary-total rbdButton">
                            <span className="btn-text" style={{
                                display:"flex",
                                justifyContent:"space-between",
                                alignItems:"center",
                                width:"100%"
                            }}>Total
                                <span>
                                    ₹{(Number(testFees) + Number(bookingFees) + Number(Tax) - Number(Discount)).toFixed(2)}
                                </span>
                            </span>

                        </button>
                    </div>
                </div>


                <hr style={{
                    marginBottom: "1rem",
                    marginTop: "1rem",
                    border: 'none',
                    borderTop: '1px solid #e0e0e0',
                    width: '100%',
                    margin: "auto"
                }} />

                {/* Footer */}
                <div className="step1-footer-buttons">
                    <button className="step1-back-btn rbdButton  reset-Btn reportBtn" onClick={onBack}>
                        <span className='btn-text'><IoArrowBack className="step1-back-icon " /> Back</span>
                    </button>
                    <button className="step1-next-btn rbdButton "><span className='btn-text' onClick={onNext}>Proceed To Pay</span></button>
                </div>
            </div>
        </>
    )
}