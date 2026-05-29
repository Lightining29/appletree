import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, User, LayoutDashboard } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Scroll listener
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    // Auth Listener
    const checkAuth = () => {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        setUser(null);
      }
    };

    checkAuth();
    
    // Listen to storage events to update sync
    window.addEventListener('storage', checkAuth);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('storage', checkAuth);
    };
  }, [location]); // Re-run auth sync on page transition

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setIsMobileMenuOpen(false);
    navigate('/');
  };

  const baseLinks = [
    { name: 'HOME', path: '/' },
    { name: 'SERVICES', path: '/#services' },
    { name: 'PROJECTS', path: '/#projects' },
    { name: 'ABOUT US', path: '/#about' },
    { name: 'FAQs', path: '/#faqs' },
    { name: 'CAREERS', path: '/careers' },
    { name: 'CONTACT', path: '/contact' }
  ];

  // If user is admin, append Dashboard route
  const navLinks = user && user.role === 'admin' 
    ? [{ name: 'DASHBOARD', path: '/dashboard' }, ...baseLinks]
    : baseLinks;

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled glass' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          APPLETREE INFOTECH
        </Link>

        {/* Desktop Nav */}
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.name}>
              {link.path.startsWith('/#') && location.pathname === '/' ? (
                <a href={link.path.replace('/', '')} className="nav-link">
                  {link.name}
                  <span className="nav-underline"></span>
                </a>
              ) : (
                <Link to={link.path} className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}>
                  {link.name}
                  <span className="nav-underline"></span>
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Auth CTA Controls */}
        <div className="nav-auth-cta">
          {user ? (
            <div className="nav-user-profile">
              <span className="nav-user-greeting">Hi, {user.name.split(' ')[0]}</span>
              <button className="nav-logout-btn" onClick={handleLogout} title="Log Out">
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn-primary" style={{ padding: '0.45rem 1.25rem', fontSize: '0.85rem' }}>
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          {navLinks.map((link) => (
            <li key={link.name}>
              {link.path.startsWith('/#') && location.pathname === '/' ? (
                <a 
                  href={link.path.replace('/', '')} 
                  className="mobile-nav-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ) : (
                <Link 
                  to={link.path} 
                  className="mobile-nav-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              )}
            </li>
          ))}
          
          <li style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1.5rem', marginTop: '0.5rem' }}>
            {user ? (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>Logged in as: {user.name}</span>
                <button className="btn-outline" onClick={handleLogout} style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <Link 
                to="/login" 
                className="btn-primary" 
                style={{ display: 'block', textAlign: 'center', width: '100%' }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Sign In
              </Link>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
