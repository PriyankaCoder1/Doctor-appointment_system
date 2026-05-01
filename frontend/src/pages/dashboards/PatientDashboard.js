import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

const mockAppointments = [
  { id: 1, doctor: 'Dr. John Doe', time: '2025-08-02 10:00', status: 'Confirmed' },
  { id: 2, doctor: 'Dr. Jane Smith', time: '2025-08-03 14:00', status: 'Pending' },
];

const mockHistory = [
  { id: 1, doctor: 'Dr. John Doe', date: '2025-07-15', diagnosis: 'Flu', prescription: 'Rest, fluids' },
  { id: 2, doctor: 'Dr. Jane Smith', date: '2025-06-10', diagnosis: 'Allergy', prescription: 'Antihistamines' },
];

const mockDoctors = [
  { 
    id: 1, 
    name: 'Dr. Sarah Johnson', 
    specialty: 'Cardiology',
    hospital: 'City General Hospital',
    hospitalAddress: '123 Medical Center Dr, Downtown',
    hospitalPhone: '+1-555-0101',
    rating: 4.8
  },
  { 
    id: 2, 
    name: 'Dr. Michael Chen', 
    specialty: 'Dermatology',
    hospital: 'Sunshine Medical Center',
    hospitalAddress: '456 Health Ave, Midtown',
    hospitalPhone: '+1-555-0102',
    rating: 4.6
  },
  { 
    id: 3, 
    name: 'Dr. Emily Davis', 
    specialty: 'Neurology',
    hospital: 'Regional Hospital',
    hospitalAddress: '789 Care Blvd, Uptown',
    hospitalPhone: '+1-555-0103',
    rating: 4.9
  },
  { 
    id: 4, 
    name: 'Dr. Robert Wilson', 
    specialty: 'Orthopedics',
    hospital: 'City General Hospital',
    hospitalAddress: '123 Medical Center Dr, Downtown',
    hospitalPhone: '+1-555-0101',
    rating: 4.7
  },
  { 
    id: 5, 
    name: 'Dr. John Doe', 
    specialty: 'Cardiology',
    hospital: 'Metro Health Center',
    hospitalAddress: '321 Wellness St, Eastside',
    hospitalPhone: '+1-555-0104',
    rating: 4.5
  },
  { 
    id: 6, 
    name: 'Dr. Jane Smith', 
    specialty: 'Dermatology',
    hospital: 'Sunshine Medical Center',
    hospitalAddress: '456 Health Ave, Midtown',
    hospitalPhone: '+1-555-0102',
    rating: 4.8
  },
  { 
    id: 7, 
    name: 'Dr. Charlie Lee', 
    specialty: 'Pediatrics',
    hospital: 'Children\'s Hospital',
    hospitalAddress: '654 Kids Lane, Westside',
    hospitalPhone: '+1-555-0105',
    rating: 4.9
  },
];

export default function PatientDashboard() {
  const [searchDoctor, setSearchDoctor] = useState('');
  const [selectedHospital, setSelectedHospital] = useState('');
  const [appointments, setAppointments] = useState(mockAppointments);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ doctor: '', date: '', time: '' });
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({ name: 'Alice Smith', age: 29, email: 'alice.smith@patient.com', phone: '+1-555-987-6543' });
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelId, setCancelId] = useState(null);
  const [cancelReason, setCancelReason] = useState('');
  const [notifications, setNotifications] = useState([
    'Your appointment with Dr. John Doe is confirmed.',
    'New message from Dr. Jane Smith.',
  ]);
  const [searchParams] = useSearchParams();

  // Get unique hospitals for filter
  const uniqueHospitals = [...new Set(mockDoctors.map(doctor => doctor.hospital))];

  // Check URL parameters for pre-selected doctor
  useEffect(() => {
    const doctorName = searchParams.get('doctor');
    const openModal = searchParams.get('openModal');
    
    if (doctorName && openModal === 'true') {
      // Find the doctor ID by name
      const selectedDoctor = mockDoctors.find(d => d.name === decodeURIComponent(doctorName));
      if (selectedDoctor) {
        setForm(prev => ({ ...prev, doctor: selectedDoctor.id.toString() }));
        setShowModal(true);
      }
    }
  }, [searchParams]);

  // Filter doctors by name, specialty, or hospital
  const filteredDoctors = mockDoctors.filter(d => {
    const matchesSearch = d.name.toLowerCase().includes(searchDoctor.toLowerCase()) ||
                         d.specialty.toLowerCase().includes(searchDoctor.toLowerCase()) ||
                         d.hospital.toLowerCase().includes(searchDoctor.toLowerCase());
    const matchesHospital = !selectedHospital || d.hospital === selectedHospital;
    return matchesSearch && matchesHospital;
  });

  const handleBookClick = () => setShowModal(true);
  const handleClose = () => setShowModal(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (form.doctor && form.date && form.time) {
      const doctorName = mockDoctors.find(d => d.id === parseInt(form.doctor)).name;
      setAppointments([
        ...appointments,
        {
          id: appointments.length + 1,
          doctor: doctorName,
          time: `${form.date} ${form.time}`,
          status: 'Pending'
        }
      ]);
      setNotifications([
        `Appointment booked with ${doctorName} on ${form.date} at ${form.time}.`,
        ...notifications
      ]);
      setForm({ doctor: '', date: '', time: '' });
      setShowModal(false);
    }
  };

  // Edit Profile handlers
  const handleEditProfile = () => setShowEditProfile(true);
  const handleProfileChange = e => {
    setProfileForm({ ...profileForm, [e.target.name]: e.target.value });
  };
  const handleProfileSubmit = e => {
    e.preventDefault();
    setShowEditProfile(false);
  };

  // Cancel Appointment handlers
  const handleCancelClick = id => {
    setCancelId(id);
    setShowCancelModal(true);
  };
  const handleCancelSubmit = e => {
    e.preventDefault();
    const canceledApp = appointments.find(app => app.id === cancelId);
    setAppointments(appointments.filter(app => app.id !== cancelId));
    setNotifications([
      `Appointment with ${canceledApp.doctor} on ${canceledApp.time} canceled. Reason: ${cancelReason}`,
      ...notifications
    ]);
    setCancelReason('');
    setCancelId(null);
    setShowCancelModal(false);
    // Optionally, store cancelReason somewhere or send to backend
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">Patient Dashboard</h2>

      {/* Notifications */}
      <div className="mb-3">
        <h5>Notifications</h5>
        <ul className="list-group">
          {notifications.map((note, idx) => (
            <li key={idx} className="list-group-item list-group-item-info">{note}</li>
          ))}
        </ul>
      </div>

      {/* Summary Cards */}
      <div className="row mb-4">
        <div className="col-md-4 mb-2">
          <div className="card text-center">
            <div className="card-body">
              <h5 className="card-title">Upcoming Appointments</h5>
              <p className="card-text display-6">{appointments.length}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-2">
          <div className="card text-center">
            <div className="card-body">
              <h5 className="card-title">Doctors Visited</h5>
              <p className="card-text display-6">{mockHistory.length}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-2">
          <div className="card text-center">
            <div className="card-body">
              <h5 className="card-title">Prescriptions</h5>
              <p className="card-text display-6">{mockHistory.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditProfile && (
        <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleProfileSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">Edit Profile</h5>
                  <button type="button" className="btn-close" onClick={() => setShowEditProfile(false)}></button>
                </div>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input type="text" className="form-control" name="name" value={profileForm.name} onChange={handleProfileChange} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Age</label>
                    <input type="number" className="form-control" name="age" value={profileForm.age} onChange={handleProfileChange} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" name="email" value={profileForm.email} onChange={handleProfileChange} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Phone</label>
                    <input type="text" className="form-control" name="phone" value={profileForm.phone} onChange={handleProfileChange} required />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowEditProfile(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Save</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Appointment Modal */}
      {showCancelModal && (
        <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleCancelSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">Cancel Appointment</h5>
                  <button type="button" className="btn-close" onClick={() => setShowCancelModal(false)}></button>
                </div>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Reason for cancellation</label>
                    <textarea
                      className="form-control"
                      value={cancelReason}
                      onChange={e => setCancelReason(e.target.value)}
                      required
                    />
                  </div>
                  <p className="text-danger">Are you sure you want to cancel this appointment?</p>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowCancelModal(false)}>Close</button>
                  <button type="submit" className="btn btn-danger">Cancel Appointment</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Profile Section */}
      <div className="card mb-4">
        <div className="card-header">Profile</div>
        <div className="card-body">
          <p><strong>Name:</strong> {profileForm.name}</p>
          <p><strong>Age:</strong> {profileForm.age}</p>
          <p><strong>Email:</strong> {profileForm.email}</p>
          <p><strong>Phone:</strong> {profileForm.phone}</p>
          <button className="btn btn-outline-primary btn-sm" onClick={handleEditProfile}>Edit Profile</button>
        </div>
      </div>

      {/* Book Appointment Button */}
      <div className="mb-4">
        <button className="btn btn-success" onClick={handleBookClick}>Book New Appointment</button>
      </div>

      {/* Book Appointment Modal */}
      {showModal && (
        <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">Book Appointment</h5>
                  <button type="button" className="btn-close" onClick={handleClose}></button>
                </div>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Doctor</label>
                    <select
                      className="form-select"
                      name="doctor"
                      value={form.doctor}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Doctor</option>
                      {mockDoctors.map(doc => (
                        <option key={doc.id} value={doc.id}>
                          {doc.name} ({doc.specialty})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Date</label>
                    <input
                      type="date"
                      className="form-control"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Time</label>
                    <input
                      type="time"
                      className="form-control"
                      name="time"
                      value={form.time}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={handleClose}>Cancel</button>
                  <button type="submit" className="btn btn-success">Book</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Search/Filter Doctors */}
      <div className="row mb-3">
        <div className="col-md-8">
          <input
            type="text"
            className="form-control"
            placeholder="Search doctors by name, specialty, or hospital..."
            value={searchDoctor}
            onChange={e => setSearchDoctor(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            value={selectedHospital}
            onChange={e => setSelectedHospital(e.target.value)}
          >
            <option value="">All Hospitals</option>
            {uniqueHospitals.map(hospital => (
              <option key={hospital} value={hospital}>{hospital}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="card mb-4">
        <div className="card-header">Doctors</div>
        <div className="card-body p-0">
          <table className="table mb-0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Specialty</th>
                <th>Hospital</th>
                <th>Rating</th>
              </tr>
            </thead>
            <tbody>
              {filteredDoctors.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center">No doctors found.</td>
                </tr>
              ) : (
                filteredDoctors.map(doc => (
                  <tr key={doc.id}>
                    <td>{doc.name}</td>
                    <td>{doc.specialty}</td>
                    <td>
                      <div>
                        <strong>{doc.hospital}</strong>
                        <br />
                        <small className="text-muted">{doc.hospitalAddress}</small>
                      </div>
                    </td>
                    <td>
                      <span className="badge bg-warning text-dark">
                        <i className="fas fa-star me-1"></i>
                        {doc.rating}/5.0
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upcoming Appointments Table */}
      <div className="card mb-4">
        <div className="card-header">Upcoming Appointments</div>
        <div className="card-body p-0">
          <table className="table mb-0">
            <thead>
              <tr>
                <th>Doctor</th>
                <th>Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center">No appointments found.</td>
                </tr>
              ) : (
                appointments.map(app => (
                  <tr key={app.id}>
                    <td>{app.doctor}</td>
                    <td>{app.time}</td>
                    <td>{app.status}</td>
                    <td>
                      <button className="btn btn-danger btn-sm" onClick={() => handleCancelClick(app.id)}>
                        Cancel
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Medical History Section */}
      <div className="card mb-4">
        <div className="card-header">Medical History</div>
        <div className="card-body p-0">
          <table className="table mb-0">
            <thead>
              <tr>
                <th>Date</th>
                <th>Doctor</th>
                <th>Diagnosis</th>
                <th>Prescription</th>
              </tr>
            </thead>
            <tbody>
              {mockHistory.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center">No history found.</td>
                </tr>
              ) : (
                mockHistory.map(hist => (
                  <tr key={hist.id}>
                    <td>{hist.date}</td>
                    <td>{hist.doctor}</td>
                    <td>{hist.diagnosis}</td>
                    <td>{hist.prescription}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
