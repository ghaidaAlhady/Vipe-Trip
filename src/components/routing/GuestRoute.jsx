/**
 * Guard for pages that only make sense when logged out (login, register).
 * Signed-in users are sent to the page they originally wanted
 * (saved by ProtectedRoute), or to Explore by default.
 */
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Loader from '../common/Loader';

function GuestRoute() {
  const { user, authLoading } = useAuth();
  const location = useLocation();

  if (authLoading) return <Loader message="Checking your session..." />;
  if (user) return <Navigate to={location.state?.from || '/explore'} replace />;

  return <Outlet />;
}

export default GuestRoute;
