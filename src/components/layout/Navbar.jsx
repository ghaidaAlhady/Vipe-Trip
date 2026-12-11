/**
 * Top navigation bar. Shows different links for guests and signed-in users,
 * and collapses into a menu button on small screens.
 */
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './Navbar.css';

const PRIVATE_LINKS = [
  { to: '/explore', label: 'Explore' },
  { to: '/groups', label: 'Groups' },
  { to: '/profile', label: 'Profile' },
];

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  async function handleLogout() {
    closeMenu();
    // Leave the protected page first; otherwise its guard would send us to /login.
    navigate('/', { replace: true });
    await logout();
  }

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" onClick={closeMenu}>
          VibeTrip
        </Link>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={menuOpen}
          aria-controls="navbar-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">Toggle menu</span>☰
        </button>

        <ul id="navbar-menu" className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          <li>
            <NavLink to="/" end onClick={closeMenu}>
              Home
            </NavLink>
          </li>

          {user ? (
            <>
              {PRIVATE_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} onClick={closeMenu}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <button type="button" className="navbar__logout" onClick={handleLogout}>
                  Log out
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <NavLink to="/login" onClick={closeMenu}>
                  Log in
                </NavLink>
              </li>
              <li>
                <NavLink to="/register" className="navbar__cta" onClick={closeMenu}>
                  Sign up
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
