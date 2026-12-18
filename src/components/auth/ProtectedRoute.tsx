import React from 'react';
import { Navigate, useLocation, Outlet } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';

interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
  children?: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles, children }) => {
  const { currentUser } = useApp();
  const location = useLocation();

  // 1. If not authenticated at all -> redirect to role-specific login
  if (!currentUser) {
    if (location.pathname.startsWith('/admin')) {
      return <Navigate to="/admin/login" state={{ from: location }} replace />;
    }
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 2. Role Protection: If user role is not permitted for this route
  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    if (allowedRoles.includes('admin') && currentUser.role !== 'admin') {
      return <Navigate to="/admin/login" state={{ from: location }} replace />;
    }
    return <Navigate to={`/${currentUser.role}/dashboard`} replace />;
  }

  // 3. Authorized access granted - render children prop or react-router Outlet
  return children ? <>{children}</> : <Outlet />;
};
