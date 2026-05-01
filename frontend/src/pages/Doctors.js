import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = JSON.parse(localStorage.getItem('user') || 'null');
    
    setIsLoggedIn(!!token);
    setUser(userData);
    
    // Mock doctors data
    setDoctors([
      { 
        id: 1, 
        name: 'Dr. Sarah Johnson', 
        specialty: 'Cardiology', 
        experience: '15 years',
        rating: 4.8,
        patients: 1200,
        consultationFee: 150,
        availability: 'Available',
        description: 'Expert in heart diseases and cardiovascular treatments'
      },
      { 
        id: 2, 
        name: 'Dr. Michael Chen', 
        specialty: 'Dermatology', 
        experience: '12 years',
        rating: 4.7,
        patients: 980,
        consultationFee: 120,
        availability: 'Available',
        description: 'Specialist in skin conditions and cosmetic treatments'
      },
      { 
        id: 3, 
        name: 'Dr. Emily Davis', 
        specialty: 'Neurology', 
        experience: '18 years',
        rating: 4.9,
        patients: 1500,
        consultationFee: 180,
        availability: 'Available',
        description: 'Expert in brain and nervous system disorders'
      },
      { 
        id: 4, 
        name: 'Dr. Robert Wilson', 
        specialty: 'Orthopedics', 
        experience: '20 years',
        rating: 4.6,
        patients: 1100,
        consultationFee: 200,
        availability: 'Available',
        description: 'Specialist in bone, joint, and muscle treatments'
      },
      { 
        id: 5, 
        name: 'Dr. Lisa Brown', 
        specialty: 'Pediatrics', 
        experience: '10 years',
        rating: 4.8,
        patients: 800,
        consultationFee: 100,
        availability: 'Available',
        description: 'Expert in children\'s health and development'
      },
      { 
        id: 6, 
        name: 'Dr. James Miller', 
        specialty: 'General Medicine', 
        experience: '14 years',
        rating: 4.5,
        patients: 2000,
        consultationFee: 80,
        availability: 'Available',
        description: 'General practitioner for overall health and wellness'
      }
    ]);
  }, []);

  const specialties = ['All', 'Cardiology', 'Dermatology', 'Neurology', 'Orthopedics', 'Pediatrics', 'General Medicine'];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === '' || selectedSpecialty === 'All' || 
                            doctor.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const handleBookAppointment = (doctorId) => {
    if (!isLoggedIn) {
      alert('Please login to book an appointment.');
      navigate('/login');
      return;
    }
    
    if (user.role !== 'PATIENT') {
      alert('Only patients can book appointments.');
      return;
    }
    
    // Redirect to booking page
    navigate(`/book-appointment/${doctorId}`);
  };

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1>Our Doctors</h1>
            <div className="text-muted">
              {filteredDoctors.length} doctor(s) found
            </div>
          </div>

          {/* Search and Filter */}
          <div className="row mb-4">
            <div className="col-md-6">
              <div className="input-group">
                <span className="input-group-text">
                  <i className="fas fa-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search doctors by name or specialty..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-6">
              <select
                className="form-select"
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
              >
                {specialties.map(specialty => (
                  <option key={specialty} value={specialty}>
                    {specialty}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Doctors Grid */}
          <div className="row">
            {filteredDoctors.map((doctor) => (
              <div key={doctor.id} className="col-lg-4 col-md-6 mb-4">
                <div className="card doctor-card h-100">
                  <div className="card-body text-center">
                    <div className="doctor-avatar mb-3">
                      <i className="fas fa-user-md fa-4x text-primary"></i>
                    </div>
                    
                    <h5 className="card-title">{doctor.name}</h5>
                    <p className="text-primary fw-bold mb-2">{doctor.specialty}</p>
                    <p className="text-muted small mb-3">{doctor.description}</p>
                    
                    <div className="doctor-stats mb-3">
                      <div className="row text-center">
                        <div className="col-4">
                          <small className="text-muted">Experience</small>
                          <div className="fw-bold">{doctor.experience}</div>
                        </div>
                        <div className="col-4">
                          <small className="text-muted">Rating</small>
                          <div className="fw-bold">
                            <i className="fas fa-star text-warning"></i> {doctor.rating}
                          </div>
                        </div>
                        <div className="col-4">
                          <small className="text-muted">Patients</small>
                          <div className="fw-bold">{doctor.patients}</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="consultation-fee mb-3">
                      <span className="badge bg-success fs-6">
                        ${doctor.consultationFee} consultation
                      </span>
                    </div>
                    
                    <div className="availability mb-3">
                      <span className={`badge ${doctor.availability === 'Available' ? 'bg-success' : 'bg-danger'}`}>
                        <i className="fas fa-circle me-1"></i>
                        {doctor.availability}
                      </span>
                    </div>
                    
                    <button
                      className="btn btn-primary w-100"
                      onClick={() => handleBookAppointment(doctor.id)}
                    >
                      <i className="fas fa-calendar-plus me-2"></i>
                      Book Appointment
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredDoctors.length === 0 && (
            <div className="text-center py-5">
              <i className="fas fa-search fa-3x text-muted mb-3"></i>
              <h4>No doctors found</h4>
              <p className="text-muted">Try adjusting your search criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
