import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Home.css';

export default function Home() {
  const [doctors, setDoctors] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [statsVisible, setStatsVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const statsRef = useRef(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = JSON.parse(localStorage.getItem('user') || 'null');
    
    setIsLoggedIn(!!token);
    setUser(userData);
    
    // Fetch doctors for display
    fetchDoctors();

    // Set up scroll animation for stats section
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStatsVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, []);

  const fetchDoctors = async () => {
    try {
      // Mock some doctors for display with hospital information
      setDoctors([
        { 
          id: 1, 
          name: 'Dr. Sarah Johnson', 
          specialty: 'Cardiology', 
          experience: '15 years', 
          availability: 'Available',
          hospital: 'City General Hospital',
          hospitalAddress: '123 Medical Center Dr, Downtown',
          hospitalPhone: '+1-555-0101',
          rating: 4.8
        },
        { 
          id: 2, 
          name: 'Dr. Michael Chen', 
          specialty: 'Dermatology', 
          experience: '12 years', 
          availability: 'Available',
          hospital: 'Sunshine Medical Center',
          hospitalAddress: '456 Health Ave, Midtown',
          hospitalPhone: '+1-555-0102',
          rating: 4.6
        },
        { 
          id: 3, 
          name: 'Dr. Emily Davis', 
          specialty: 'Neurology', 
          experience: '18 years', 
          availability: 'Available',
          hospital: 'Regional Hospital',
          hospitalAddress: '789 Care Blvd, Uptown',
          hospitalPhone: '+1-555-0103',
          rating: 4.9
        },
        { 
          id: 4, 
          name: 'Dr. Robert Wilson', 
          specialty: 'Orthopedics', 
          experience: '20 years', 
          availability: 'Available',
          hospital: 'City General Hospital',
          hospitalAddress: '123 Medical Center Dr, Downtown',
          hospitalPhone: '+1-555-0101',
          rating: 4.7
        }
      ]);
    } catch (error) {
      console.error('Error fetching doctors:', error);
    }
  };

  const handleViewDoctors = () => {
    if (!isLoggedIn) {
      alert('Please login to view doctors and book appointments.');
      return;
    }
    window.location.href = '/doctors';
  };

  const handleBookAppointment = (doctorId) => {
    if (!isLoggedIn) {
      alert('Please login to book an appointment.');
      return;
    }
    
    // Find the doctor details
    const selectedDoctor = doctors.find(d => d.id === doctorId);
    
    // Redirect based on user role
    if (user?.role === 'PATIENT') {
      // Redirect to patient dashboard with doctor pre-selected
      const doctorName = selectedDoctor ? encodeURIComponent(selectedDoctor.name) : '';
      const doctorSpecialty = selectedDoctor ? encodeURIComponent(selectedDoctor.specialty) : '';
      const hospitalName = selectedDoctor ? encodeURIComponent(selectedDoctor.hospital) : '';
      const hospitalAddress = selectedDoctor ? encodeURIComponent(selectedDoctor.hospitalAddress) : '';
      window.location.href = `/patient-dashboard?doctor=${doctorName}&specialty=${doctorSpecialty}&hospital=${hospitalName}&address=${hospitalAddress}&openModal=true`;
    } else if (user?.role === 'DOCTOR') {
      // Doctors can view their dashboard
      window.location.href = '/doctor-dashboard';
    } else if (user?.role === 'ADMIN') {
      // Admins can view admin dashboard
      window.location.href = '/admin-dashboard';
    } else {
      // Fallback to doctors page
      window.location.href = '/doctors';
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      alert('Please login to search for doctors.');
      return;
    }
    // Redirect to doctors page with search query
    window.location.href = `/doctors?search=${encodeURIComponent(searchQuery)}`;
  };

  return (
    <div className="home-container">
      {/* Enhanced Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-6">
              <h1 className="hero-title">
                Book Your Doctor Appointment Online
              </h1>
              <p className="hero-subtitle">
                Find the best doctors in your area and book appointments instantly. 
                Quality healthcare at your fingertips with our advanced booking system.
              </p>
              
              {/* Search Bar */}
              <div className="hero-search-container">
                <form onSubmit={handleSearch} className="hero-search-form">
                  <div className="search-input-group">
                    <div className="search-icon">
                      <i className="fas fa-search"></i>
                    </div>
                    <input
                      type="text"
                      className="search-input"
                      placeholder="Search for doctors, specialties, or hospitals"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button type="submit" className="search-button">
                      <i className="fas fa-arrow-right"></i>
                    </button>
                  </div>
                </form>
              </div>

              <div className="hero-buttons">
                <Link to="/login" className="btn btn-lg me-3 hero-btn-primary">
                  <i className="fas fa-sign-in-alt me-2"></i>
                  Login Now
                </Link>
                <Link to="/register" className="btn btn-lg hero-btn-secondary">
                  <i className="fas fa-user-plus me-2"></i>
                  Register Now
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="hero-image">
                <div className="doctor-illustration">
                  <i className="fas fa-user-md fa-10x text-white"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section py-5" ref={statsRef}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <h2 className="section-title">Our Impact</h2>
              <p className="section-subtitle">Connecting patients with quality healthcare</p>
            </div>
          </div>
          
          <div className="row justify-content-center">
            <div className="col-lg-3 col-md-6 mb-4">
              <div className={`stats-card ${statsVisible ? 'animate-in' : ''}`}>
                <div className="stats-icon">
                  <span className="stats-emoji">👨‍⚕️</span>
                </div>
                <div className="stats-content">
                  <h3 className="stats-number">500+</h3>
                  <p className="stats-label">Doctors</p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-3 col-md-6 mb-4">
              <div className={`stats-card ${statsVisible ? 'animate-in' : ''}`} style={{ animationDelay: '0.2s' }}>
                <div className="stats-icon">
                  <span className="stats-emoji">🧑‍🤝‍🧑</span>
                </div>
                <div className="stats-content">
                  <h3 className="stats-number">10K+</h3>
                  <p className="stats-label">Patients</p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-3 col-md-6 mb-4">
              <div className={`stats-card ${statsVisible ? 'animate-in' : ''}`} style={{ animationDelay: '0.4s' }}>
                <div className="stats-icon">
                  <span className="stats-emoji">📅</span>
                </div>
                <div className="stats-content">
                  <h3 className="stats-number">50K+</h3>
                  <p className="stats-label">Appointments</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Specialties Section */}
      <section className="specialties-section py-5">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <h2 className="section-title">Top Specialties</h2>
              <p className="section-subtitle">Find doctors by their area of expertise</p>
            </div>
          </div>
          
          <div className="row">
            {[
              { name: 'Cardiology', icon: 'fas fa-heartbeat', count: '25 Doctors' },
              { name: 'Dermatology', icon: 'fas fa-hand-holding-medical', count: '18 Doctors' },
              { name: 'Neurology', icon: 'fas fa-brain', count: '15 Doctors' },
              { name: 'Orthopedics', icon: 'fas fa-bone', count: '22 Doctors' },
              { name: 'Pediatrics', icon: 'fas fa-baby', count: '20 Doctors' },
              { name: 'General Medicine', icon: 'fas fa-stethoscope', count: '35 Doctors' }
            ].map((specialty, index) => (
              <div key={index} className="col-lg-2 col-md-4 col-sm-6 mb-4">
                <div className="specialty-card">
                  <div className="specialty-icon">
                    <i className={`${specialty.icon} fa-3x`}></i>
                  </div>
                  <h5 className="specialty-name">{specialty.name}</h5>
                  <p className="specialty-count">{specialty.count}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section py-5 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <h2 className="section-title">How It Works</h2>
              <p className="section-subtitle">Simple steps to book your appointment</p>
            </div>
          </div>
          
          <div className="row">
            {[
              { step: '1', title: 'Search Doctor', description: 'Find doctors by specialty, location, or name', icon: 'fas fa-search' },
              { step: '2', title: 'Book Slot', description: 'Choose your preferred date and time slot', icon: 'fas fa-calendar-check' },
              { step: '3', title: 'Visit Clinic', description: 'Go to the clinic at your scheduled time', icon: 'fas fa-hospital' },
              { step: '4', title: 'Get Treatment', description: 'Receive quality medical care from experts', icon: 'fas fa-user-md' }
            ].map((item, index) => (
              <div key={index} className="col-lg-3 col-md-6 mb-4">
                <div className="step-card">
                  <div className="step-number">{item.step}</div>
                  <div className="step-icon">
                    <i className={`${item.icon} fa-2x`}></i>
                  </div>
                  <h5 className="step-title">{item.title}</h5>
                  <p className="step-description">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Available Doctors Section */}
      <section className="doctors-section py-5">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <h2 className="section-title">Our Expert Doctors</h2>
              <p className="section-subtitle">
                Meet our qualified healthcare professionals
              </p>
            </div>
          </div>
          
          <div className="row">
            {doctors.slice(0, 4).map((doctor) => (
              <div key={doctor.id} className="col-lg-3 col-md-6 mb-4">
                <div className="doctor-card">
                  <div className="doctor-avatar">
                    <i className="fas fa-user-md fa-3x"></i>
                  </div>
                  <div className="doctor-info">
                    <h5 className="doctor-name">{doctor.name}</h5>
                    <p className="doctor-specialty">{doctor.specialty}</p>
                    <p className="doctor-hospital">
                      <i className="fas fa-hospital me-1"></i>
                      {doctor.hospital}
                    </p>
                    <p className="doctor-experience">{doctor.experience}</p>
                    <p className="doctor-rating">
                      <i className="fas fa-star text-warning me-1"></i>
                      {doctor.rating}/5.0
                    </p>
                    <p className="doctor-availability">
                      <i className="fas fa-circle text-success me-1"></i>
                      {doctor.availability}
                    </p>
                    <button 
                      className="btn btn-primary btn-sm"
                      onClick={() => handleBookAppointment(doctor.id)}
                    >
                      {user?.role === 'PATIENT' ? 'Book Appointment' : 
                       user?.role === 'DOCTOR' ? 'View Profile' : 
                       user?.role === 'ADMIN' ? 'Manage Doctor' : 'Book Appointment'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-4">
            <button 
              className="btn btn-outline-primary btn-lg"
              onClick={handleViewDoctors}
            >
              <i className="fas fa-users me-2"></i>
              View All Doctors
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section py-5 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <h2 className="section-title">What Our Patients Say</h2>
            </div>
          </div>
          <div className="row">
            {[
              { name: 'John Smith', role: 'Patient', content: 'Excellent service! Booking appointments has never been easier. The doctors are professional and caring.', rating: 5 },
              { name: 'Sarah Johnson', role: 'Patient', content: 'Great platform for managing my medical appointments. The interface is user-friendly and intuitive.', rating: 5 },
              { name: 'Mike Davis', role: 'Patient', content: 'Professional and reliable service. Highly recommended for anyone looking for quality healthcare.', rating: 5 }
            ].map((testimonial, index) => (
              <div key={index} className="col-lg-4 mb-4">
                <div className="testimonial-card">
                  <div className="testimonial-rating">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <i key={i} className="fas fa-star text-warning"></i>
                    ))}
                  </div>
                  <div className="testimonial-content">
                    <p>"{testimonial.content}"</p>
                  </div>
                  <div className="testimonial-author">
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section py-5">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <h2 className="section-title">Frequently Asked Questions</h2>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <div className="accordion" id="faqAccordion">
                {[
                  { q: 'How do I book an appointment?', a: 'Simply search for a doctor, select your preferred time slot, and confirm your booking. You will receive a confirmation email.' },
                  { q: 'Can I cancel my appointment?', a: 'Yes, you can cancel your appointment up to 24 hours before the scheduled time through your dashboard.' },
                  { q: 'What if I need to reschedule?', a: 'You can reschedule your appointment by logging into your account and selecting a new time slot.' },
                  { q: 'Is my personal information secure?', a: 'Yes, we use advanced encryption and security measures to protect your personal and medical information.' }
                ].map((faq, index) => (
                  <div key={index} className="accordion-item">
                    <h2 className="accordion-header">
                      <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target={`#faq${index}`}>
                        {faq.q}
                      </button>
                    </h2>
                    <div id={`faq${index}`} className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                      <div className="accordion-body">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}