import React, { useState } from 'react';
import './HomePageCss/TestimonialSection.css';
import TestimonialCarousel, { users } from './TestimonialCarousal';

export default function TestimonialSection() {
    const [activeTestimonial, setActiveTestimonial] = useState(users[0]);
    const [showModal, setShowModal] = useState(false);
    const [feedbackData, setFeedbackData] = useState({
        username: '',
        email: '',
        feedback: '',
    });

    const getTrimmedComment = (comment) => {
        return comment.length > 30 ? comment.slice(0, 150) + '...' : comment;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFeedbackData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Submitted Feedback:", feedbackData);
        // Optionally send data to a server here
        setShowModal(false);
        setFeedbackData({ username: '', email: '', feedback: '' }); // Reset form
    };

    return (
        <div className="testimonialContainer">
            <h2 className="rb-title testimonial-title">Client Testimonial</h2>

            <div className="testimonialMiddleSection">
                <TestimonialCarousel onSlideChange={setActiveTestimonial} />
            </div>

            <div className="testimonialLowerSection">
                <div className="videoSection">
                    <video controls className="responsiveVideo">
                        <source src="" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                </div>

                <div className="testimonialTextSection">
                    <div className="testimonialTextCircleDiv" />
                    <p style={{ margin: "0", fontStyle: "italic", color: "#333" }}>
                        "{getTrimmedComment(activeTestimonial.comments)}"
                    </p>
                    <p style={{ marginTop: "0.5rem", fontWeight: "bold" }}>
                        - {activeTestimonial.name}
                    </p>
                </div>

                <div className="testimonianlButton">
                    <div className="buttonWrapper">
                        <button className='feedbackbtn rbdButton' onClick={() => setShowModal(true)}>
                            <span className='btn-text'>Give Feedback</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Feedback Modal */}
            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <span className="close-btn-feedback" onClick={() => setShowModal(false)}>&times;</span>
                        <h3>Give Your Feedback</h3>
                        <form onSubmit={handleSubmit} className="feedback-form">
                            <label>
                                Name:
                                <input type="text" name="username" value={feedbackData.username} onChange={handleChange} required />
                            </label>
                            <label>
                                Email:
                                <input type="email" name="email" value={feedbackData.email} onChange={handleChange} required />
                            </label>
                            <label>
                                Feedback:
                                <textarea name="feedback" rows="4" value={feedbackData.feedback} onChange={handleChange} required />
                            </label>
                            <button type="submit" className="rbdButton"> <span className='btn-text'>Submit</span></button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
