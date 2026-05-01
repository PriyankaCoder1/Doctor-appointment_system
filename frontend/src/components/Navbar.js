import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = JSON.parse(localStorage.getItem('user') || 'null');

    setIsLoggedIn(!!token);
    setUser(userData);

    console.log('Token:', token);
    console.log('User Data:', userData);

    // Check for saved dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setIsDarkMode(savedDarkMode);
    applyDarkMode(savedDarkMode);
  }, []);

  const applyDarkMode = (darkMode) => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  };

  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode.toString());
    applyDarkMode(newDarkMode);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setIsLoggedIn(false);
    navigate('/');
    alert('Logged out successfully');
  };

  const handleUserTypeSelect = (userType) => {
    console.log('Selected User Type:', userType);
    // Redirect to login page with the selected user type
    navigate(`/login?type=${userType.toLowerCase()}`);
  };

  const normalizedRole = user?.role?.replace('ROLE_', '');


const getDashboardLink = () => {
  if (!normalizedRole) return null;

  switch (normalizedRole) {
    case 'ADMIN':
      return '/admin/dashboard';
    case 'DOCTOR':
      return '/doctor/dashboard';
    case 'PATIENT':
      return '/patient/dashboard';
    default:
      return null;
  }
};

 const getDashboardText = () => {
  if (!normalizedRole) return 'Dashboard';

  switch (normalizedRole) {
    case 'ADMIN':
      return 'Admin Dashboard';
    case 'DOCTOR':
      return 'Doctor Dashboard';
    case 'PATIENT':
      return 'Patient Dashboard';
    default:
      return 'Dashboard';
  }
};
  return (
    <nav className={`navbar navbar-expand-lg navbar-dark ${isDarkMode ? 'bg-dark' : 'bg-primary'}`}>
      <div className="container">
        <Link className="navbar-brand" to="/">
          <strong>Doctor Appointment System</strong>
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/doctors">Doctors</Link>
            </li>
          </ul>
          
          <ul className="navbar-nav">
            {/* Dark Mode Toggle */}
            <li className="nav-item">
              <button 
                className="btn btn-link nav-link border-0"
                onClick={toggleDarkMode}
                title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}></i>
              </button>
            </li>

            {isLoggedIn ? (
              <>
                {/* User Profile Dropdown */}
                <li className="nav-item dropdown">
                  <button 
                    className="nav-link dropdown-toggle d-flex align-items-center btn btn-link" 
                    type="button"
                    role="button" 
                    data-bs-toggle="dropdown"
                  >
                    <i className="fas fa-user-circle me-2"></i>
                    {user?.name}
                  </button>
                  <ul className="dropdown-menu">
                    <li>
                      <span className="dropdown-item-text">
                        <small>Logged in as: <strong>{normalizedRole}</strong></small>
                      </span>
                    </li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      {getDashboardLink() && (
                        <Link className="dropdown-item" to={getDashboardLink()}>
                          <i className="fas fa-tachometer-alt me-2"></i>
                          {getDashboardText()}
                        </Link>
                      )}
                    </li>
                    <li>
                      <button className="dropdown-item" onClick={handleLogout}>
                        <i className="fas fa-sign-out-alt me-2"></i>
                        Logout
                      </button>
                    </li>
                  </ul>
                </li>
              </>
            ) : (
              <>
                {/* User Type Dropdown for non-logged-in users */}
                <li className="nav-item dropdown">
                  <a 
                    className="nav-link dropdown-toggle d-flex align-items-center" 
                    href="#" 
                    role="button" 
                    data-bs-toggle="dropdown"
                  >
                    <i className="fas fa-user me-2"></i>
                    User
                  </a>
                  <ul className="dropdown-menu">
                    <li>
                      <button 
                        className="dropdown-item" 
                        onClick={() => handleUserTypeSelect('Patient')}
                      >
                        <i className="fas fa-user-injured me-2"></i>
                        Patient
                      </button>
                    </li>
                    <li>
                      <button 
                        className="dropdown-item" 
                        onClick={() => handleUserTypeSelect('Doctor')}
                      >
                        <i className="fas fa-user-md me-2"></i>
                        Doctor
                      </button>
                    </li>
                    <li>
                      <button 
                        className="dropdown-item" 
                        onClick={() => handleUserTypeSelect('Admin')}
                      >
                        <i className="fas fa-user-shield me-2"></i>
                        Admin
                      </button>
                    </li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <Link className="dropdown-item" to="/register">
                        <i className="fas fa-user-plus me-2"></i>
                        Register
                      </Link>
                    </li>
                  </ul>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
