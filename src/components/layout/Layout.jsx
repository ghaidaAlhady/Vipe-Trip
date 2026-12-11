/**
 * Shared page layout: navbar on top, page content in the middle, footer at the bottom.
 * <Outlet /> renders the page that matches the current route.
 */
import { Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Alert from '../common/Alert';
import Footer from './Footer';
import Navbar from './Navbar';

function Layout() {
  const { isFirebaseConfigured } = useAuth();

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="app-main">
        <div className="container">
          {!isFirebaseConfigured && (
            <Alert type="info">
              Firebase is not configured yet. Copy <code>.env.example</code> to <code>.env</code>,
              add your keys and restart the dev server to enable accounts.
            </Alert>
          )}
        </div>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
