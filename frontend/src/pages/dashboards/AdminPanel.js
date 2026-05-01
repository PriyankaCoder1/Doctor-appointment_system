import React from 'react';
import { Link } from 'react-router-dom'; 



<Link to="/admin/dashboard" className="btn btn-primary">Go to Admin Dashboard</Link>

export default function AdminPanel() {
  return (
    <div className="container-fluid mt-4">
      <div className="row">
        <nav className="col-md-3 col-lg-2 d-md-block bg-light sidebar collapse">
          <div className="position-sticky pt-3">
            <ul className="nav flex-column">
              <li className="nav-item">
                <a className="nav-link active" href="#doctors">
                  Manage Doctors
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#specialties">
                  Manage Specialties
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#appointments">
                  View Appointments
                </a>
              </li>
            </ul>
          </div>
        </nav>

    <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
      <h2>Admin Panel</h2>
      <div className="mb-3">
        <a href="/admin/dashboard" className="btn btn-primary">Go to Admin Dashboard</a>
      </div>

      <section id="doctors" className="my-4">
        <h3>Doctors</h3>
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead>
              <tr>
                <th>Name</th>
                <th>Specialty</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Dr. John Smith</td>
                <td>Cardiology</td>
                <td>john.smith@example.com</td>
                <td>+1 555-1234</td>
                <td><span className="badge bg-success">Active</span></td>
              </tr>
              <tr>
                <td>Dr. Jane Doe</td>
                <td>Dermatology</td>
                <td>jane.doe@example.com</td>
                <td>+1 555-5678</td>
                <td><span className="badge bg-danger">Inactive</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

          <section id="specialties" className="my-4">
            <h3>Specialties</h3>
            <div className="table-responsive">
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Specialty</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Cardiology</td>
                    <td>Heart related treatments and surgeries</td>
                  </tr>
                  <tr>
                    <td>Dermatology</td>
                    <td>Skin related treatments and care</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="appointments" className="my-4">
            <h3>Appointments</h3>
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Mary Johnson</td>
                    <td>Dr. John Smith</td>
                    <td>2024-06-15</td>
                    <td><span className="badge bg-warning text-dark">Pending</span></td>
                  </tr>
                  <tr>
                    <td>James Williams</td>
                    <td>Dr. Jane Doe</td>
                    <td>2024-06-16</td>
                    <td><span className="badge bg-success">Confirmed</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
