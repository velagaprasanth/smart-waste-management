import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, userProfile } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && userProfile && !allowedRoles.includes(userProfile.role)) {
    // Redirect to appropriate dashboard based on user role
    switch (userProfile.role) {
      case 'admin':
        return <Navigate to="/admin/dashboard" replace />;
      case 'collector':
        return <Navigate to="/collector/dashboard" replace />;
      case 'citizen':
      default:
        return <Navigate to="/citizen/dashboard" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;