import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [selectedUserType, setSelectedUserType] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    // Get user type from URL parameters
    const userType = searchParams.get('type');
    if (userType) {
      setSelectedUserType(userType.charAt(0).toUpperCase() + userType.slice(1));
    }
  }, [searchParams]);

  const validate = () => {
    const errors = {};
    if (!form.email) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      errors.email = 'Email is invalid';
    }
    if (!form.password) {
      errors.password = 'Password is required';
    }
    setErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      setLoading(true);
      try {
        console.log('Logging in with:', form.email);
        
        const response = await axios.post('http://localhost:8080/api/auth/login', {
          email: form.email,
          password: form.password
        });
        
        console.log('Login response:', response.data);
        
        alert('Login successful!');
        
        // Store token and user data
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        // Verify data is stored
        console.log('Stored token:', localStorage.getItem('token'));
        console.log('Stored user:', localStorage.getItem('user'));
        
        // Small delay to ensure localStorage is set
        setTimeout(() => {
          // Redirect based on role
          const userRole = response.data.user.role;
          console.log('Redirecting based on role:', userRole);
          
          if (userRole === 'ADMIN') {
            navigate('/admin-dashboard');
          } else if (userRole === 'DOCTOR') {
            navigate('/doctor-dashboard');
          } else if (userRole === 'PATIENT') {
            navigate('/patient-dashboard');
          } else {
            alert('Unknown user role: ' + userRole);
          }
        }, 100);
        
      } catch (error) {
        console.error('Login error:', error);
        alert('Login failed: ' + (error.response?.data?.message || error.message));
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <header className="mb-4 text-center">
        <h1 style={{ fontWeight: '700', color: '#2c3e50', fontSize: '2.5rem' }}>
          Doctor Appointment System
        </h1>
        {selectedUserType ? (
          <div className="alert alert-info" role="alert">
            <i className={`fas ${selectedUserType === 'Patient' ? 'fa-user-injured' : 
                          selectedUserType === 'Doctor' ? 'fa-user-md' : 'fa-user-shield'} me-2`}></i>
            Logging in as <strong>{selectedUserType}</strong>
          </div>
        ) : (
          <p style={{ fontSize: '1.1rem', color: '#34495e' }}>
            Welcome back! Please login to continue
          </p>
        )}
      </header>
      
      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            disabled={loading}
          />
          {errors.email && <div className="invalid-feedback">{errors.email}</div>}
        </div>
        
        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            className={`form-control ${errors.password ? 'is-invalid' : ''}`}
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            disabled={loading}
          />
          {errors.password && <div className="invalid-feedback">{errors.password}</div>}
        </div>
        
        <button 
          type="submit" 
          className="btn btn-primary w-100 btn-lg"
          disabled={loading}
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
        
        <div className="text-center mt-3">
          <p>
            Don't have an account? 
            <a href="/register" className="text-decoration-none ms-1">Sign up here</a>
          </p>
        </div>
      </form>
    </div>
  );
}
