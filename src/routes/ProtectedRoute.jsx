import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Loader2 } from 'lucide-react';

const ProtectedRoute = () => {
  const { user, loading } = useSelector((state) => state.auth);
  const location = useLocation();

  // Prevent premature redirection while Firebase is still checking auth state
  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-gray-50">
        <Loader2 className="w-10 h-10 animate-spin text-rose-600" />
      </div>
    );
  }

  // FR-2: Secure login check
  // If no user is detected, the Guest is redirected to Login
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Registered Users (FR-15) are allowed to access the nested route (Dashboard/Settings)
  return <Outlet />;
};

export default ProtectedRoute;