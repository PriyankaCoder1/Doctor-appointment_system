

import React from "react";

export default function About() {
  return (
    <div className="container my-5">
      {/* Heading */}
      <div className="text-center mb-4">
        <h1 className="fw-bold text-primary">About DoctorApp</h1>
        <p className="text-muted fs-5">
          DoctorApp is an online doctor appointment system designed to simplify healthcare access
          for patients, doctors, and administrators.
        </p>
      </div>

      {/* Card Section */}
      <div className="card shadow-lg p-4 border-0" style={{ borderRadius: "12px" }}>
        <h3 className="fw-bold mb-3 text-secondary">Why Choose DoctorApp?</h3>
        <p className="text-muted">
          We make healthcare accessible, fast, and secure. Whether you're a patient looking for
          doctors, a doctor managing appointments, or an admin monitoring the system, DoctorApp
          ensures a smooth and user-friendly experience.
        </p>

        {/* Features */}
        <h4 className="fw-bold mt-4 mb-3 text-dark">Features:</h4>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            <span className="fw-semibold text-primary">✓</span> Book appointments online
          </li>
          <li className="list-group-item">
            <span className="fw-semibold text-success">✓</span> Manage schedules and availability
          </li>
          <li className="list-group-item">
            <span className="fw-semibold text-warning">✓</span> Role-based dashboards for patients,
            doctors, and admins
          </li>
          <li className="list-group-item">
            <span className="fw-semibold text-danger">✓</span> Secure and user-friendly interface
          </li>
        </ul>
      </div>
    </div>
  );
}



