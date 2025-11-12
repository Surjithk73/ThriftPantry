import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface CustomerRouteProps {
  children: React.ReactNode;
}

const CustomerRoute: React.FC<CustomerRouteProps> = ({ children }) => {
  const { isAuthenticated, user } = useAuth();

  // If user is logged in as business, redirect to dashboard
  if (isAuthenticated && user?.role === 'business') {
    return <Navigate to="/dashboard" replace />;
  }

  // Otherwise, allow access (for non-logged-in users and regular users)
  return <>{children}</>;
};

export default CustomerRoute;

