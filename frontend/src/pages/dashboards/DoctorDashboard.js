import React, { useState } from 'react';

const mockAppointments = [
  { id: 1, patient: 'Alice Smith', time: '2025-08-02 10:00', status: 'Confirmed' },
  { id: 2, patient: 'Bob Lee', time: '2025-08-03 14:00', status: 'Pending' },
];

const mockProfile = {
  name: 'Dr. John Doe',
  specialty: 'Cardiology',
  email: 'john.doe@doctor.com',
  phone: '+1-555-123-4567',
};

// Add mock availability for each doctor
const doctorAvailability = {
  1: [ // Dr. John Doe
    { date: '2025-08-02', time: '10:00' },
    { date: '2025-08-03', time: '14:00' }
  ],
  2: [ // Dr. Jane Smith
    { date: '2025-08-04', time: '09:00' }
  ],
  // ...other doctors
};

export default function DoctorDashboard() {
  const [appointments, setAppointments] = useState(mockAppointments);
  const [notifications, setNotifications] = useState([
    'Your appointment with Alice Smith is confirmed.',
    'New message from admin.',
  ]);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({ ...mockProfile });
  const [showAvailabilityModal, setShowAvailabilityModal] = useState(false);
  const [availability, setAvailability] = useState([
    { date: '2025-08-02', time: '10:00' },
    { date: '2025-08-03', time: '14:00' },
  ]);
  const [newAvailability, setNewAvailability] = useState({ date: '', time: '' });
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelId, setCancelId] = useState(null);
  const [cancelReason, setCancelReason] = useState('');
  const [form, setForm] = useState({ date: '', time: '' });
  const [availableSlots, setAvailableSlots] = useState([]);

  // Edit Profile handlers
  const handleEditProfile = () => setShowEditProfile(true);
  const handleProfileChange = e => {
    setProfileForm({ ...profileForm, [e.target.name]: e.target.value });
  };
  const handleProfileSubmit = e => {
    e.preventDefault();
    setNotifications([
      `Profile updated: ${profileForm.name}, ${profileForm.specialty}`,
      ...notifications,
    ]);
    setShowEditProfile(false);
  };

  // Update Availability handlers
  const handleUpdateAvailability = () => setShowAvailabilityModal(true);
  const handleAvailabilityChange = e => {
    setNewAvailability({ ...newAvailability, [e.target.name]: e.target.value });
  };
  const handleAvailabilitySubmit = e => {
    e.preventDefault();
    setAvailability([...availability, { ...newAvailability }]);
    setNotifications([
      `Availability updated: ${newAvailability.date} at ${newAvailability.time}`,
      ...notifications,
    ]);
    setNewAvailability({ date: '', time: '' });
    setShowAvailabilityModal(false);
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
      `Your appointment with ${profileForm.name} on ${canceledApp.time} was cancelled by the doctor. Reason: ${cancelReason}`,
      ...notifications
    ]);
    setCancelReason('');
    setCancelId(null);
    setShowCancelModal(false);
  };

  // Form handlers
  const handleChange = e => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    // Update available slots based on selected date
    if (name === 'date') {
      const slots = availability.filter(slot => slot.date === value);
      setAvailableSlots(slots);
      if (slots.length > 0 && !slots.find(slot => slot.time === form.time)) {
        setForm({ ...form, time: '' }); // Reset time if no longer available
      }
    }
  };

  // Book Appointment handlers
  const handleBookSubmit = e => {
    e.preventDefault();
    // Add booking logic here if needed
    // Example: setNotifications([...notifications, 'Appointment booked!']);
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">Doctor Dashboard</h2>

      {/* Notifications */}
      <div className="mb-3">
        <h5>Notifications</h5>
        <ul className="list-group">
          {notifications.map((note, idx) => (
            <li key={idx} className="list-group-item list-group-item-info">{note}</li>
          ))}
        </ul>
      </div>

      {/* Profile Section */}
      <div className="card mb-4">
        <div className="card-header">Profile</div>
        <div className="card-body">
          <p><strong>Name:</strong> {profileForm.name}</p>
          <p><strong>Specialty:</strong> {profileForm.specialty}</p>
          <p><strong>Email:</strong> {profileForm.email}</p>
          <p><strong>Phone:</strong> {profileForm.phone}</p>
          <button className="btn btn-outline-primary btn-sm" onClick={handleEditProfile}>Edit Profile</button>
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
                    <label className="form-label">Specialty</label>
                    <input type="text" className="form-control" name="specialty" value={profileForm.specialty} onChange={handleProfileChange} required />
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

      {/* Update Availability Button */}
      <div className="mb-4">
        <button className="btn btn-success" onClick={handleUpdateAvailability}>Update Availability</button>
      </div>

      {/* Update Availability Modal */}
      {showAvailabilityModal && (
        <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleAvailabilitySubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">Update Availability</h5>
                  <button type="button" className="btn-close" onClick={() => setShowAvailabilityModal(false)}></button>
                </div>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Date</label>
                    <input type="date" className="form-control" name="date" value={newAvailability.date} onChange={handleAvailabilityChange} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Time</label>
                    <input type="time" className="form-control" name="time" value={newAvailability.time} onChange={handleAvailabilityChange} required />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowAvailabilityModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-success">Update</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Availability List */}
      <div className="card mb-4">
        <div className="card-header">Availability</div>
        <div className="card-body">
          <ul>
            {availability.map((slot, idx) => (
              <li key={idx}>{slot.date} at {slot.time}</li>
            ))}
          </ul>
        </div>
      </div>

      Appointments Table
      <div className="card mb-4">
        <div className="card-header">Appointments</div>
        <div className="card-body p-0">
          <table className="table mb-0">
            <thead>
              <tr>
                <th>Patient</th>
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
                    <td>{app.patient}</td>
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
    </div>
    
  );
}
