import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const role = user?.role;

  // Debug logging
  console.log('PrivateRoute Debug:', {
    token: token ? 'exists' : 'missing',
    user: user,
    role: role,
    allowedRoles: allowedRoles
  });

  if (!token) {
    console.log('No token found, redirecting to login');
    return <Navigate to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    console.log(`Role ${role} not in allowed roles:`, allowedRoles);
    return <Navigate to="/" />;
  }

  console.log('Access granted to:', role);
  return children;
};

export default PrivateRoute;
