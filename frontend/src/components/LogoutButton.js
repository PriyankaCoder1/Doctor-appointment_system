import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Remove token and user data from localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Redirect to home page
    navigate('/');
    
    // Optional: Show success message
    alert('Logged out successfully');
  };

  return (
    <button 
      className="btn btn-outline-danger" 
      onClick={handleLogout}
      style={{ marginLeft: '10px' }}
    >
      Logout
    </button>
  );
}
