import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user') || 'null');
    const token = localStorage.getItem('token');
    
    console.log('AdminDashboard - User:', storedUser);
    console.log('AdminDashboard - Token:', token ? 'exists' : 'missing');
    
    if (!token || !storedUser) {
      navigate('/login');
      return;
    }
    
    if (storedUser.role !== 'ADMIN') {
      alert('Access denied. Admin role required.');
      navigate('/');
      return;
    }
    
    setUser(storedUser);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab />;
      case 'doctors':
        return <ManageDoctorsTab />;
      case 'patients':
        return <ManagePatientsTab />;
      case 'appointments':
        return <ViewAppointmentsTab />;
      default:
        return <OverviewTab />;
    }
  };

  if (!user) {
    return <div className="container mt-4"><div className="text-center">Loading...</div></div>;
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1>Admin Dashboard</h1>
            <button className="btn btn-danger" onClick={handleLogout}>
              <i className="fas fa-sign-out-alt me-2"></i>
              Logout
            </button>
          </div>
          
          <div className="alert alert-success">
            <h4>Welcome, {user.name}!</h4>
            <p>You are logged in as: <strong>{user.role}</strong></p>
            <p>Email: {user.email}</p>
          </div>

          {/* Navigation Tabs */}
          <ul className="nav nav-tabs mb-4">
            <li className="nav-item">
              <button 
                className={`nav-link ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                <i className="fas fa-tachometer-alt me-2"></i>
                Overview
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${activeTab === 'doctors' ? 'active' : ''}`}
                onClick={() => setActiveTab('doctors')}
              >
                <i className="fas fa-user-md me-2"></i>
                Manage Doctors
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${activeTab === 'patients' ? 'active' : ''}`}
                onClick={() => setActiveTab('patients')}
              >
                <i className="fas fa-users me-2"></i>
                Manage Patients
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${activeTab === 'appointments' ? 'active' : ''}`}
                onClick={() => setActiveTab('appointments')}
              >
                <i className="fas fa-calendar-alt me-2"></i>
                View Appointments
              </button>
            </li>
          </ul>

          {/* Tab Content */}
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}

// Overview Tab Component
function OverviewTab() {
  const [stats, setStats] = useState({
    totalDoctors: 0,
    totalPatients: 0,
    totalAppointments: 0,
    pendingAppointments: 0
  });

  useEffect(() => {
    // Mock data - in real app, fetch from API
    setStats({
      totalDoctors: 25,
      totalPatients: 150,
      totalAppointments: 89,
      pendingAppointments: 12
    });
  }, []);

  return (
    <div>
      <h3>System Overview</h3>
      <div className="row">
        <div className="col-lg-3 col-md-6 mb-4">
          <div className="card bg-primary text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <h4>{stats.totalDoctors}</h4>
                  <p>Total Doctors</p>
                </div>
                <div>
                  <i className="fas fa-user-md fa-2x"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-md-6 mb-4">
          <div className="card bg-success text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <h4>{stats.totalPatients}</h4>
                  <p>Total Patients</p>
                </div>
                <div>
                  <i className="fas fa-users fa-2x"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-md-6 mb-4">
          <div className="card bg-info text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <h4>{stats.totalAppointments}</h4>
                  <p>Total Appointments</p>
                </div>
                <div>
                  <i className="fas fa-calendar-alt fa-2x"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-md-6 mb-4">
          <div className="card bg-warning text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <h4>{stats.pendingAppointments}</h4>
                  <p>Pending Appointments</p>
                </div>
                <div>
                  <i className="fas fa-clock fa-2x"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Manage Doctors Tab Component
function ManageDoctorsTab() {
  const [doctors, setDoctors] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Mock doctors data
    setDoctors([
      { id: 1, name: 'Dr. Sarah Johnson', specialty: 'Cardiology', email: 'sarah.johnson@hospital.com', phone: '+1-555-0101', status: 'Active' },
      { id: 2, name: 'Dr. Michael Chen', specialty: 'Dermatology', email: 'michael.chen@hospital.com', phone: '+1-555-0102', status: 'Active' },
      { id: 3, name: 'Dr. Emily Davis', specialty: 'Neurology', email: 'emily.davis@hospital.com', phone: '+1-555-0103', status: 'Active' },
      { id: 4, name: 'Dr. Robert Wilson', specialty: 'Orthopedics', email: 'robert.wilson@hospital.com', phone: '+1-555-0104', status: 'Inactive' }
    ]);
  }, []);

  const filteredDoctors = doctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteDoctor = (doctorId) => {
    if (window.confirm('Are you sure you want to delete this doctor?')) {
      setDoctors(doctors.filter(doctor => doctor.id !== doctorId));
      alert('Doctor deleted successfully');
    }
  };

  const handleEditDoctor = (doctor) => {
    setEditingDoctor(doctor);
    setShowAddForm(true);
  };

  const handleAddDoctor = () => {
    setEditingDoctor(null);
    setShowAddForm(true);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Manage Doctors</h3>
        <button className="btn btn-primary" onClick={handleAddDoctor}>
          <i className="fas fa-plus me-2"></i>
          Add New Doctor
        </button>
      </div>

      {/* Search */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="input-group">
            <span className="input-group-text">
              <i className="fas fa-search"></i>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search doctors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Doctors Table */}
      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Specialty</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredDoctors.map((doctor) => (
              <tr key={doctor.id}>
                <td>{doctor.id}</td>
                <td>{doctor.name}</td>
                <td>{doctor.specialty}</td>
                <td>{doctor.email}</td>
                <td>{doctor.phone}</td>
                <td>
                  <span className={`badge ${doctor.status === 'Active' ? 'bg-success' : 'bg-danger'}`}>
                    {doctor.status}
                  </span>
                </td>
                <td>
                  <button 
                    className="btn btn-sm btn-outline-primary me-2"
                    onClick={() => handleEditDoctor(doctor)}
                  >
                    <i className="fas fa-edit"></i>
                  </button>
                  <button 
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDeleteDoctor(doctor.id)}
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Doctor Modal */}
      {showAddForm && (
        <AddEditDoctorModal
          doctor={editingDoctor}
          onClose={() => setShowAddForm(false)}
          onSave={(doctorData) => {
            if (editingDoctor) {
              // Update existing doctor
              setDoctors(doctors.map(d => d.id === editingDoctor.id ? { ...d, ...doctorData } : d));
              alert('Doctor updated successfully');
            } else {
              // Add new doctor
              const newDoctor = { ...doctorData, id: doctors.length + 1, status: 'Active' };
              setDoctors([...doctors, newDoctor]);
              alert('Doctor added successfully');
            }
            setShowAddForm(false);
          }}
        />
      )}
    </div>
  );
}

// Manage Patients Tab Component
function ManagePatientsTab() {
  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Mock patients data
    setPatients([
      { id: 1, name: 'John Smith', email: 'john.smith@email.com', phone: '+1-555-0201', age: 35, status: 'Active' },
      { id: 2, name: 'Mary Johnson', email: 'mary.johnson@email.com', phone: '+1-555-0202', age: 28, status: 'Active' },
      { id: 3, name: 'David Wilson', email: 'david.wilson@email.com', phone: '+1-555-0203', age: 42, status: 'Blocked' },
      { id: 4, name: 'Sarah Davis', email: 'sarah.davis@email.com', phone: '+1-555-0204', age: 31, status: 'Active' }
    ]);
  }, []);

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleToggleStatus = (patientId) => {
    setPatients(patients.map(patient => 
      patient.id === patientId 
        ? { ...patient, status: patient.status === 'Active' ? 'Blocked' : 'Active' }
        : patient
    ));
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Manage Patients</h3>
      </div>

      {/* Search */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="input-group">
            <span className="input-group-text">
              <i className="fas fa-search"></i>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search patients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Patients Table */}
      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Age</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPatients.map((patient) => (
              <tr key={patient.id}>
                <td>{patient.id}</td>
                <td>{patient.name}</td>
                <td>{patient.email}</td>
                <td>{patient.phone}</td>
                <td>{patient.age}</td>
                <td>
                  <span className={`badge ${patient.status === 'Active' ? 'bg-success' : 'bg-danger'}`}>
                    {patient.status}
                  </span>
                </td>
                <td>
                  <button 
                    className={`btn btn-sm ${patient.status === 'Active' ? 'btn-outline-danger' : 'btn-outline-success'}`}
                    onClick={() => handleToggleStatus(patient.id)}
                  >
                    <i className={`fas ${patient.status === 'Active' ? 'fa-ban' : 'fa-check'}`}></i>
                    {patient.status === 'Active' ? ' Block' : ' Unblock'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// View Appointments Tab Component
function ViewAppointmentsTab() {
  const [appointments, setAppointments] = useState([]);
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => {
    // Mock appointments data
    setAppointments([
      { 
        id: 1, 
        patientName: 'John Smith', 
        doctorName: 'Dr. Sarah Johnson', 
        date: '2024-01-15', 
        time: '10:00 AM',
        status: 'Pending',
        specialty: 'Cardiology'
      },
      { 
        id: 2, 
        patientName: 'Mary Johnson', 
        doctorName: 'Dr. Michael Chen', 
        date: '2024-01-16', 
        time: '2:00 PM',
        status: 'Approved',
        specialty: 'Dermatology'
      },
      { 
        id: 3, 
        patientName: 'David Wilson', 
        doctorName: 'Dr. Emily Davis', 
        date: '2024-01-17', 
        time: '11:00 AM',
        status: 'Completed',
        specialty: 'Neurology'
      },
      { 
        id: 4, 
        patientName: 'Sarah Davis', 
        doctorName: 'Dr. Robert Wilson', 
        date: '2024-01-18', 
        time: '3:00 PM',
        status: 'Cancelled',
        specialty: 'Orthopedics'
      }
    ]);
  }, []);

  const filteredAppointments = appointments.filter(appointment =>
    filterStatus === 'All' || appointment.status === filterStatus
  );

  const handleUpdateStatus = (appointmentId, newStatus) => {
    setAppointments(appointments.map(appointment =>
      appointment.id === appointmentId
        ? { ...appointment, status: newStatus }
        : appointment
    ));
    alert(`Appointment status updated to ${newStatus}`);
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Pending': return 'bg-warning';
      case 'Approved': return 'bg-success';
      case 'Completed': return 'bg-info';
      case 'Cancelled': return 'bg-danger';
      default: return 'bg-secondary';
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>View Appointments</h3>
        <div>
          <select 
            className="form-select"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Appointments Table */}
      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient Name</th>
              <th>Doctor Name</th>
              <th>Specialty</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAppointments.map((appointment) => (
              <tr key={appointment.id}>
                <td>{appointment.id}</td>
                <td>{appointment.patientName}</td>
                <td>{appointment.doctorName}</td>
                <td>{appointment.specialty}</td>
                <td>{appointment.date}</td>
                <td>{appointment.time}</td>
                <td>
                  <span className={`badge ${getStatusBadgeClass(appointment.status)}`}>
                    {appointment.status}
                  </span>
                </td>
                <td>
                  {appointment.status === 'Pending' && (
                    <>
                      <button 
                        className="btn btn-sm btn-success me-2"
                        onClick={() => handleUpdateStatus(appointment.id, 'Approved')}
                      >
                        <i className="fas fa-check"></i> Approve
                      </button>
                      <button 
                        className="btn btn-sm btn-danger"
                        onClick={() => handleUpdateStatus(appointment.id, 'Cancelled')}
                      >
                        <i className="fas fa-times"></i> Cancel
                      </button>
                    </>
                  )}
                  {appointment.status === 'Approved' && (
                    <button 
                      className="btn btn-sm btn-info"
                      onClick={() => handleUpdateStatus(appointment.id, 'Completed')}
                    >
                      <i className="fas fa-check-circle"></i> Mark Complete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Add/Edit Doctor Modal Component
function AddEditDoctorModal({ doctor, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: doctor?.name || '',
    specialty: doctor?.specialty || '',
    email: doctor?.email || '',
    phone: doctor?.phone || ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">
              {doctor ? 'Edit Doctor' : 'Add New Doctor'}
            </h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Specialty</label>
                <select
                  className="form-select"
                  name="specialty"
                  value={formData.specialty}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Specialty</option>
                  <option value="Cardiology">Cardiology</option>
                  <option value="Dermatology">Dermatology</option>
                  <option value="Neurology">Neurology</option>
                  <option value="Orthopedics">Orthopedics</option>
                  <option value="Pediatrics">Pediatrics</option>
                  <option value="General Medicine">General Medicine</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Phone</label>
                <input
                  type="tel"
                  className="form-control"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {doctor ? 'Update Doctor' : 'Add Doctor'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}