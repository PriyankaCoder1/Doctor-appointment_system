

import React from "react";

export default function Contact() {
  return (
    <div className="container my-5">
      {/* Heading Section */}
      <div className="text-center mb-4">
        <h1 className="fw-bold text-primary">Contact Us</h1>
        <p className="text-muted fs-5">
          Have questions, feedback, or need support?  
          We’re here to help you anytime!
        </p>
      </div>

      {/* Contact Card */}
      <div
        className="card shadow-lg p-4 border-0 mx-auto"
        style={{ maxWidth: "600px", borderRadius: "12px" }}
      >
        <h3 className="fw-bold mb-3 text-secondary text-center">Get in Touch</h3>

        {/* Contact Info */}
        <ul className="list-group list-group-flush mb-4">
          <li className="list-group-item">
            <strong>Email:</strong>{" "}
            <a href="mailto:support@doctorapp.com" className="text-decoration-none text-primary">
              support@doctorapp.com
            </a>
          </li>
          <li className="list-group-item">
            <strong>Phone:</strong>{" "}
            <a href="tel:+18001234567" className="text-decoration-none text-success">
              +1-800-123-4567
            </a>
          </li>
          <li className="list-group-item">
            <strong>Address:</strong> 123 Health St, Wellness City
          </li>
        </ul>

        {/* Contact Form */}
        <h4 className="fw-bold text-dark mb-3">Send Us a Message</h4>
        <form>
          <div className="mb-3">
            <label htmlFor="name" className="form-label fw-semibold">
              Name
            </label>
            <input
              type="text"
              id="name"
              className="form-control"
              placeholder="Enter your name"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="message" className="form-label fw-semibold">
              Message
            </label>
            <textarea
              id="message"
              className="form-control"
              rows="4"
              placeholder="Write your message here"
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary w-100 fw-bold">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
