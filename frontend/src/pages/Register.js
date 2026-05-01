import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'PATIENT' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const errors = {};
    if (!form.name) {
      errors.name = 'Name is required';
    }
    if (!form.email) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      errors.email = 'Email is invalid';
    }
    if (!form.password) {
      errors.password = 'Password is required';
    } else if (form.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }
    if (!form.role) {
      errors.role = 'Role is required';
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
        console.log('Registering with data:', form);
        
        const response = await axios.post('http://localhost:8080/api/auth/register', {
          name: form.name,
          email: form.email,
          password: form.password,
          role: form.role
        });
        
        console.log('Registration response:', response.data);
        
        alert('Registration successful!');
        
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
        console.error('Registration error:', error);
        alert('Registration failed: ' + (error.response?.data?.message || error.message));
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '500px' }}>
      <header className="mb-4 text-center">
        <h1 style={{ fontWeight: '700', color: '#2c3e50', fontSize: '2.5rem' }}>
          Doctor Appointment System
        </h1>
        <p style={{ fontSize: '1.1rem', color: '#34495e' }}>
          Create your account to get started
        </p>
      </header>
      
      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Full Name</label>
          <input
            id="name"
            name="name"
            type="text"
            className={`form-control ${errors.name ? 'is-invalid' : ''}`}
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            disabled={loading}
          />
          {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>
        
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
            placeholder="Create a password"
            value={form.password}
            onChange={handleChange}
            disabled={loading}
          />
          {errors.password && <div className="invalid-feedback">{errors.password}</div>}
        </div>
        
        <div className="mb-4">
          <label htmlFor="role" className="form-label">I want to register as:</label>
          <select
            id="role"
            name="role"
            className={`form-select ${errors.role ? 'is-invalid' : ''}`}
            value={form.role}
            onChange={handleChange}
            disabled={loading}
          >
            <option value="PATIENT">Patient</option>
            <option value="DOCTOR">Doctor</option>
            <option value="ADMIN">Admin</option>
          </select>
          {errors.role && <div className="invalid-feedback">{errors.role}</div>}
          <div className="form-text">
            Choose your role to access the appropriate dashboard
          </div>
        </div>
        
        <button 
          type="submit" 
          className="btn btn-success w-100 btn-lg"
          disabled={loading}
        >
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
        
        <div className="text-center mt-3">
          <p>
            Already have an account? 
            <a href="/login" className="text-decoration-none ms-1">Login here</a>
          </p>
        </div>
      </form>
    </div>
  );
}
