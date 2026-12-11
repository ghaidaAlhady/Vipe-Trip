/**
 * Guard for pages that only make sense when logged out (login, register).
 * Signed-in users are sent to the Explore page instead.
 */
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Loader from '../common/Loader';

function GuestRoute() {
  const { user, authLoading } = useAuth();

  if (authLoading) return <Loader message="Checking your session..." />;
  if (user) return <Navigate to="/explore" replace />;

  return <Outlet />;
}

export default GuestRoute;
